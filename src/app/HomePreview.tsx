'use client';

import * as React from 'react';
import { ScrollView, View } from 'react-native';
import { Card, Text, List, FAB, Appbar } from 'react-native-paper';
import type { AppContent } from './ContentEditor';

interface HomePreviewProps {
  content?: AppContent;
}

const defaultContent: AppContent = {
  welcomeTitle: "Welcome",
  welcomeSubtitle: "React Native Paper • Preview",
  welcomeDescription: "This is a simple home screen preview rendered with React Native Paper components (Card, List, FAB) inside a device frame.",
  menuItems: {
    profile: { title: "Profile", description: "View your profile" },
    settings: { title: "Settings", description: "Adjust preferences" },
    help: { title: "Help", description: "Get support" }
  }
};

export default function HomePreview({ content = defaultContent }: HomePreviewProps) {
  const [fabOpen, setFabOpen] = React.useState(false);

  return (
    <View style={{ 
      flex: 1, 
      height: '100%',
      position: 'relative',
      backgroundColor: '#fff'
    }}>
      <Appbar.Header>  
        <Appbar.Content title="Home" />
      </Appbar.Header>
      
      <View style={{ 
        flex: 1, 
        position: 'relative',
        minHeight: 400
      }}>
        <ScrollView 
          contentContainerStyle={{ 
            padding: 16, 
            gap: 16,
            paddingBottom: 88 // MD3: FAB height (56) + bottom margin (16) + extra spacing (16) = 88
          }}
          style={{ flex: 1 }}
        >
          <Card>
            <Card.Title title={content.welcomeTitle} subtitle={content.welcomeSubtitle} />
            <Card.Content>
              <Text>
                {content.welcomeDescription}
              </Text>
            </Card.Content>
          </Card>

          <List.Section>
            <List.Subheader>Options</List.Subheader>
            <List.Item
              title={content.menuItems.profile.title}
              description={content.menuItems.profile.description}
              left={props => <List.Icon {...props} icon="account" />}
              onPress={() => alert(content.menuItems.profile.title)}
            />
            <List.Item
              title={content.menuItems.settings.title}
              description={content.menuItems.settings.description}
              left={props => <List.Icon {...props} icon="cog" />}
              onPress={() => alert(content.menuItems.settings.title)}
            />
            <List.Item
              title={content.menuItems.help.title}
              description={content.menuItems.help.description}
              left={props => <List.Icon {...props} icon="help-circle" />}
              onPress={() => alert(content.menuItems.help.title)}
            />
          </List.Section>
        </ScrollView>

        <FAB
          icon={fabOpen ? 'close' : 'plus'}
          onPress={() => setFabOpen(v => !v)}
          style={{ 
            position: 'absolute', 
            right: 16, 
            bottom: 16, // Material Design 3 standard: 16dp from bottom edge
            zIndex: 1000
          }}
        />
      </View>
    </View>
  );
}
