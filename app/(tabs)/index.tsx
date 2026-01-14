import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const index = () => {
  return (
    <SafeAreaView style={styles.container}> 
    <View>
      <Text>This is my first App</Text>
    </View>
    </SafeAreaView>
  )
}

export default index

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ec5454ff',
  },
  Text: {
     fontStyle: 'normal',
    fontSize: 20,
    fontWeight: '700'
  }
})
