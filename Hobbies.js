import React from 'react';
import {View,Text,Image,ScrollView} from 'react-native';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
const Hobbies =({title,description, poster})=>{
    return(
        <View>
            <Text>
                {title}
            </Text>
            <Image source ={poster} style={{width:400,height:400}}/>

            <Text>{description}</Text>

        </View>
    )
}
export default Hobbies;