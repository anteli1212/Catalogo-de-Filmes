import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Home from "../pages/home";
import Watched from "../pages/watched";
import {MaterialIcons} from "@expo/vector-icons"

const Tab = createBottomTabNavigator();

export default function BottomRoutes({route}:any){

    const {idUsuario} = route.params;

    return(

        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: {
                    paddingTop: 6,
                    shadowColor: "#000",
                    shadowOffset: {
                        width: 0,
                        height: 12,
                    },
                    shadowOpacity: 0.58,
                    shadowRadius: 16.00,
                    elevation: 24,
                },
            }}>

            <Tab.Screen 
                name="Home"
                component={Home}
                initialParams={{idUsuario}}
                options={{
                    tabBarIcon: ({focused}) => {
                        return <MaterialIcons name="home" color={focused?"#256EF5":"#D6D6D6"} size={30}/>
                    }
                }}
            />
            <Tab.Screen 
                name="Watched"
                component={Watched}
                initialParams={{idUsuario}}
                options={{
                    tabBarIcon: ({focused}) => {
                        return <MaterialIcons name="remove-red-eye" color={focused?"#256EF5":"#D6D6D6"} size={30}/>
                    }
                }}
            />
        </Tab.Navigator>
    )
}