import React from 'react'
import { KeyboardTypeOptions, StyleSheet } from 'react-native'
import { TextInput } from 'react-native-gesture-handler'
import { INPUT_COLOR } from './constants'

interface Props {   //propiedades de componente reutilizable
    placeholder: string,
    keyboardType: KeyboardTypeOptions
    changeForm: (property: string, value: string) => void; //funcion modificar el estado del formulario ()
    property: string; // propiedads del objeto del formulario
    isPassword?: boolean; //propiedad opcional para indicicar si es el campo de contraseña
}

export const InputComponent = ({ placeholder, keyboardType, changeForm, property, isPassword }: Props) => {
    return (
    <TextInput
        placeholder={placeholder}
        keyboardType= {keyboardType}
        onChangeText={(value) => changeForm(property, value)}
        secureTextEntry={isPassword}  // para el campo de contraseña
        style={styles.inputText}
    />
    ) 
}

const styles = StyleSheet.create ({
    inputText: {
        backgroundColor: INPUT_COLOR,
        paddingHorizontal: 20,
        borderRadius: 10,
        marginVertical: 10
    },
    
})