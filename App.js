import React, { Component } from 'react';
import {
     View,
     Text,
     StyleSheet,
     Image,
     TouchableOpacity
} from 'react-native';


const imgNormal   = require('./src/biscoito.png');
const imgQuebrado = require('./src/biscoitoAberto.png');

class App extends Component{

    constructor(props){
        super(props);
        this.state = {
            textoFrase: '',
            img: imgNormal,
        };

        this.quebraBiscoito = this.quebraBiscoito.bind(this);
        this.resetBiscoito  = this.resetBiscoito.bind(this);

        this.frases = [
            'Siga os bons e aprenda com eles.'                              ,
            'O bom-senso vale mais do que muito conhecimento.'              ,
            'O riso é a menor distância entre duas pessoas.'                ,
            'Deixe de lado as preocupações e seja feliz.'                   ,
            'Realize o óbvio, pense no improvável e conquiste o impossível.',
            'Acredite em milagres, mas não dependa deles.'                  ,
            'A maior barreira para o sucesso é o medo do fracasso.'     
        ];
    }

    quebraBiscoito(){
        let numeroAleatorio = Math.floor(Math.random() * this.frases.length);

        this.setState({
            textoFrase: '"' + this.frases[numeroAleatorio] + '" ',
            img       : imgQuebrado 
        });
    }

    resetBiscoito(){
        this.setState({
            textoFrase: '',
            img: imgNormal
        });
    }

    render(){
        return(
            <View style={styles.container}>
            
            <Image
                source={this.state.img}
                style={styles.img}
            />

            <Text style={styles.textoFrase}>{this.state.textoFrase}</Text>
            
            <View style={styles.areaBotoes}>
                <TouchableOpacity style={styles.botao} onPress={this.quebraBiscoito}>
                    <View style={styles.btnArea}>
                        <Text style={styles.btnTexto}>Quebrar Biscoito</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity style={styles.botaoReset} onPress={this.resetBiscoito}>
                    <View style={styles.btnArea}>
                        <Text style={styles.btnTexto}>Reset</Text>
                    </View>        
                </TouchableOpacity>
            </View>

            </View>
        );
    }
}

const styles = StyleSheet.create({
    container:{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    areaBotoes:{
        marginTop: 20,
        alignItems: 'center'
    },
    img:{
        width: 250,
        height: 250
    },
    textoFrase:{
        fontSize: 20,
        color: '#dd7b22',
        margin: 30,
        fontStyle: 'italic',
        textAlign: 'center'
    },
    botao:{
        width: 230,
        height: 50,
        borderWidth: 2,
        borderColor: '#dd7b22',
        borderRadius: 25,
    },
    botaoReset:{
        width: 150,
        height: 50,
        borderWidth: 2,
        borderColor: '#dd7b22',
        borderRadius: 25,
        marginTop: 50,
    },
    btnTexto:{
        fontSize: 18,
        textAlign: 'center',
        fontWeight: 'bold',
        color: '#dd7b22'
    },
    btnArea:{
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center'
    }
});

export default App;