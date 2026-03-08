import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

import MensProducts from "./mensProducts";
import WomensProducts from "./womensProducts";

const Tab = createMaterialTopTabNavigator();

export default function ProductsScreen() {

  return (

    <Tab.Navigator>

      <Tab.Screen
        name="Masculino"
        component={MensProducts}
      />

      <Tab.Screen
        name="Feminino"
        component={WomensProducts}
      />

    </Tab.Navigator>

  );

}