import { useEffect, useState } from 'react';
import { View, FlatList, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Cliente from '../componentes/Cliente';
import api from '../componentes/Api';

export default function ListarClientes() {

    const [dados, setDados] = useState<any[]> ([])

     async function buscarClientes(){
        const resposta = await api.get('cliente');
        setDados(resposta.data);
    }

    useEffect(
        ()=>{
            buscarClientes();
            }
    );
  return (
    <>
      <View style={styles.bloco}>
        <TouchableOpacity style={styles.btn}
        onPress={() => console.log('Cadastrar cliente')}
        >
          <Text style={styles.txtbtn}>Cadastrar Novo Cliente</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.bloco}>
        <Text style={styles.titulo}>Lista de Clientes</Text>
        
        <FlatList
            data={dados}
            keyExtractor={(item)=><Cliente nome={item.nome} cpf={item.cpf} saldo={item.saldo} id={item.id}/>}

        />
      </View> 
    </>
  );
}

const styles = StyleSheet.create({
  titulo:{
    fontSize:24,
    fontWeight:'bold',
    textAlign:'center',
    marginTop:20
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
    color: 'white'
  }
});
