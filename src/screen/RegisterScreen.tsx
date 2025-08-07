import React from "react";
import { StatusBar, Text, View } from "react-native";
import { TitleComponent } from "../components/TitleComponent";
import { PRIMARY_COLOR } from "../components/constants";
import { BodyComponent } from "../components/BodyComponent";
import { styles } from "../theme/appTheme";
import { InputComponent } from "../components/InputComponent";
import { ButtonComponent } from "../components/ButtonComponent";
import { CommonActions, useNavigation } from "@react-navigation/native";
import { TouchableOpacity } from "react-native";

export const RegisterScreen = () => {
  // funcion para modifiacr el estdo del formulario
  const changeForm = (property: string, value: string): void => {};

  //funcion para oermitir registro
  const handleLogin = (): void => {};

  //hook useNavigation para navegar entre maquinas
  const navigation = useNavigation();
  return (  
    <View>
      <StatusBar backgroundColor={PRIMARY_COLOR} />
      <TitleComponent title="Registrate" />
      <BodyComponent>
        <Text style={styles.titleWelcome}>Esta muy cerca!</Text>
        <Text style={styles.textDescription}>
          Realiza tus compras de manera rápida y segura
        </Text>
        <View style={styles.containerform}>
          <InputComponent
            placeholder="Nombre"
            keyboardType="default"
            changeForm={changeForm}
            property=""
          />
          <InputComponent
            placeholder="Usuario"
            keyboardType="default"
            changeForm={changeForm}
            property="username"
          />
          <InputComponent
            placeholder="Contraseña"
            keyboardType="default"
            changeForm={changeForm}
            property="password"
          />
        </View>
        <ButtonComponent textButton="Iniciar" handleLogin={handleLogin} />
        <TouchableOpacity
          onPress={() =>
            navigation.dispatch(CommonActions.navigate({ name: "Login" }))
          }
        >
          <Text style={styles.textRedirect}>
            Ya tienes una cuenta? Iniciar sesión ahora
          </Text>
        </TouchableOpacity>
      </BodyComponent>
    </View>
  );
};
