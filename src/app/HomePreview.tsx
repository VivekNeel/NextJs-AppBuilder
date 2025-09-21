'use client';

import * as React from 'react';
import { ScrollView, View } from 'react-native';
import { Card, Text, List, FAB, Appbar } from 'react-native-paper';

export default function HomePreview() {
  const [fabOpen, setFabOpen] = React.useState(false);

  return (
   <>
   <Appbar.Header>  
    <Appbar.Content title="Home" />
   </Appbar.Header>
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }}>
        <Card>
          <Card.Title title="Welcome" subtitle="React Native Paper • Preview" />
          <Card.Content>
            <Text>
              This is a simple home screen preview rendered with React Native Paper
              components (Card, List, FAB) inside a device frame.
            </Text>
          </Card.Content>
        </Card>

        <List.Section>
          <List.Subheader>Options</List.Subheader>
          <List.Item
            title="Profile"
            description="View your profile"
            left={props => <List.Icon {...props} icon="account" />}
            onPress={() => alert('Profile')}
          />
          <List.Item
            title="Settings"
            description="Adjust preferences"
            left={props => <List.Icon {...props} icon="cog" />}
            onPress={() => alert('Settings')}
          />
          <List.Item
            title="Help"
            description="Get support"
            left={props => <List.Icon {...props} icon="help-circle" />}
            onPress={() => alert('Help')}
          />
        </List.Section>
      </ScrollView>

      <FAB
        icon={fabOpen ? 'close' : 'plus'}
        onPress={() => setFabOpen(v => !v)}
        style={{ position: 'absolute', right: 16, bottom: 24 }}
      />
    </View>
   </>
  );
}
