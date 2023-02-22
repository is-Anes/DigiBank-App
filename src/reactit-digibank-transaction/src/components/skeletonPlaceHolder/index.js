import React from 'react'
import { View, Text } from 'react-native'
import SkeletonPlaceholder from 'react-native-skeleton-placeholder';

export default function index() {
    return (
        <SkeletonPlaceholder>
        <View style={{ flexDirection: 'row', alignItems: 'center',justifyContent:'center',marginTop:100 }}>
          <View style={{ marginLeft: 20,alignItems:'center' }}>
            <View style={{ width: 250, height: 20, borderRadius: 4 }} />
            <View
              style={{ marginTop: 6, width:100, height: 20, borderRadius: 4 }}
            />
          </View>
        </View>
        <View style={{  alignItems: 'center',justifyContent:'center',marginTop:50 }}>
          
          <View style={{ marginTop: 10 }}>
            <View
              style={{ marginTop: 6, width:100, height: 20, borderRadius: 4 }}
            />
          </View>
          <View style={{ marginTop: 20 }}>
            <View style={{ width: 250, height: 20, borderRadius: 4 }} />
            <View
              style={{ marginTop: 6, width:100, height: 20, borderRadius: 4 }}
            />
          </View>
          <View style={{ marginTop: 20 }}>
            <View style={{ width: 250, height: 20, borderRadius: 4 }} />
            <View
              style={{ marginTop: 6, width:100, height: 20, borderRadius: 4 }}
            />
          </View>
        </View>
      </SkeletonPlaceholder>
    )
}
