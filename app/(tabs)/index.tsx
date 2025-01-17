import { Image, ScrollView, StyleSheet, Text, TextInput, Touchable, TouchableOpacity, View } from 'react-native';
import { useEffect, useState } from 'react';
import axios from 'axios'

export default function HomeScreen() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [more, setMore] = useState(false);
  const [expandedItems, setExpandedItems] = useState({});
  const url = "https://www.themealdb.com/api/json/v1/1/categories.php";

   useEffect(() => {
    axios.get(url)
      .then(response => {
        console.log(response.data); 
        console.log(response.status); 
        console.log(response.headers); 
        setData(response.data.categories); 
      })
      .catch(error => {
        console.error("Error fetching data:", error); 
      })
      .finally(() => {
        setLoading(false); 
      });
  }, []);


  const toggleExpand = (id) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }))
  }

  if (loading) {
    return (
     <View>
      <Text style={{ color:'#ffff' }}>
        Loading...
      </Text>
     </View>
    )
  }
 
  return (
  <View style={styles.container}>
  <View>
    <Text style={styles.textHeader}>Foodies</Text>
  </View>
  <View style={{ marginTop: 20, marginBottom: 100 }}>
    <ScrollView>
      {data.map((item, index) => (
        <View key={index} style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 20, marginBottom: 20 }}>
          <Image source={{ uri: item.strCategoryThumb }} style={{ width: 60, height: 60, borderRadius: 30 }} />
          <View style={{ flex: 1 }}>
            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16, marginBottom: 5 }}>
              {item.strCategory}
            </Text>
            <Text style={{ color: '#fff', fontSize: 14, lineHeight: 20 }}>
              {expandedItems[item.idCategory]
                ? item.strCategoryDescription
                : `${item.strCategoryDescription.substring(0, 50)}...`}
            </Text>
            <TouchableOpacity onPress={() => toggleExpand(item.idCategory)}>
              <Text style={{ color: '#C4D9FF', marginTop: 5, fontSize: 14 }}>
                {expandedItems[item.idCategory] ? 'less' : 'more'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  </View>
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    marginLeft: 20,
    marginRight: 20,
  },
  textHeader: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 30,
  },
});