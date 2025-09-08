import { StatusBar } from 'expo-status-bar';
// very important not to forget our imports
import { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

function isEmpty (value) {
  // we want to return whether a input we give to this method is empty or not, there are 3 ways we check;
  return(
    // first we check if the object is null. if the object is null, it does not contain any values or infomation
    // therefore, the method would return that it Is empty (True)
    (value == null) ||
    // we then check whether the object has a "length" attribute (which tells us how long the data of the object is,)
    // if the object has no length, or if it does have a length, and the length, and that lenth is 0, we return that it is empty 
    (value.hasOwnProperty('length') && value.length == 0) ||
    // finally, we check the information about the object, to see again if it has a length, and whether
    // that length is == 0, if it is, then the object is of course EMPTY :)
    (value.constructor == Object && Object.keys(value.length == 0))
  )
}

export default function App() {
  // 2 variables to hold our user input
  const [firstNumber, setFirstNumber] = useState('');
  const [lastNumber, setLastNumber] = useState('');
  let answer 
  // and now a variable to hold the error state
  const [Error, setError] = useState('');
  return (
    <View style={styles.container}>
      <Text>Greeter App v2.0!</Text>
      <Text style={styles.errorText}>{Error}</Text>
      <TextInput placeholder='Please enter your first number.' onChangeText={(newText) => setFirstNumber(newText)}/>
      <TextInput placeholder='Please enter your last number.' onChangeText={(newText) => setLastNumber(newText)}/>
        <Button title="Greet Me!" onPress={
          () => {
            // when the button is pressed, we check whether we have a value for both firsy name and last name
            if ((isEmpty(firstNumber) == false) && (isEmpty(lastNumber) == false)) {
              let answer = firstNumber * lastNumber
              console.log(`The answer is, ${firstNumber} * ${lastNumber} = ${answer}!`); 
              // and tell the application that there is no error
              setError("");
            } else {
              // otherwise, we set the error message we would like to display.
              setError("Please enter text into both text boxes!");
            }
          }
          <Button title='see my greeting' onPress={() => {navigation.navigate('SecoundScreen', {
        nameSend: userName
       })
        }/>
      <StatusBar style="auto" />
    </View>
  );
};

function SecoundScreen({navigation, route}) {
  // we then make a new variable called nameGet.this will get the name from the other screen
  //by looking in the route which handles moving between screens, and finding the parameter called nameSend
  const nameGet = route.params.nameSend;
  return (
    <View style={styles.container}>
      <Text>Welcome, {nameGet}</Text>
      <Button title='Go to Main Screen' onPress={() => {navigation.navigate('MainScreen')}}/>
      <StatusBar style="auto" />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  }, errorText: {
    color: "#ff0000",
    fontWeight: "bold",
    fontSize: 30
  }
});
