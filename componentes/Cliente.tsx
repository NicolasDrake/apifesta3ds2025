import {StyleSheet, View, Text, TouchableOpacity} from 'react-native';

interface propClientes{
    id:number,
    nome:string,
    cpf:string,
    saldo:number
}

export default function Cliente({id, nome, cpf, saldo}:propClientes){
    return(
        <>
            <Text style={styles.texto}>Cod.: {id}</Text>
            <Text style={styles.texto}>Nome: {nome}</Text>
            <Text style={styles.texto}>CPF: {cpf}</Text>
            <Text style={styles.texto}>Saldo: {saldo}</Text> 

            <View style={styles.row}>
             <TouchableOpacity style={styles.btn}>
                <Text style={styles.txtbtn}>Excluir</Text>    
            </TouchableOpacity> 
            
             <TouchableOpacity style={styles.btn2}>
                <Text style={styles.txtbtn}>Editar</Text>    
            </TouchableOpacity>
            </View>       
        </>
    )
}

const styles = StyleSheet.create({
    texto:{
        fontSize:25
    },
    row:{
        flexDirection: "row",
        justifyContent: 'center',
        width: '80%'
    },
    btn:{
        flex:1,
        backgroundColor: 'gray',
        padding:15,
        borderRadius:8,
        margin:10
    },
    btn2:{
         flex:1,
        backgroundColor: 'gray',
        padding:15,
        borderRadius:8,
        margin:10
    },
    txtbtn:{
        textAlign:'center',
        color:'white'
    }
});