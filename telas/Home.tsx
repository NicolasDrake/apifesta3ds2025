import { StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function App() {
  
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Gerenciador de Festas</Text>

      <View style={styles.bloco}>
        <TouchableOpacity style={styles.btn}
         onPress={()=>navigation.navigate('ListarClientes' as never)}
        >
          <Text style={styles.txtbtn}>Cliente</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.btn}
       
        >
          <Text style={styles.txtbtn}>Usuário</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo:{
    fontSize:35,
    fontWeight:'bold'
  },
  bloco:{
  width:'100%'
  },
  btn:{
    backgroundColor:'gray',
    marginLeft:'10%',
    marginRight:'10%',
    marginTop:20,
    padding:20,
    borderRadius:20
  },
  txtbtn:{
    textAlign:'center',
    fontSize:20,
    color:'white'
  }
});
