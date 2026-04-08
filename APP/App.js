import React, { useState } from 'react';
import { StatusBar, ScrollView, View, TouchableOpacity } from 'react-native';
import styled from 'styled-components/native';
import { MaterialCommunityIcons, MaterialIcons, Feather } from '@expo/vector-icons';

// --- Cores Oficiais ---
const COLORS = {
  purple: '#830ad1',
  background: '#ffffff',
  lightGray: '#f0f1f5',
  textPrimary: '#000000',
  textSecondary: '#666666',
  pillActive: '#f0e6f7', // Fundo lilás do ícone ativo
};

// --- Estilização ---
const Container = styled.SafeAreaView`
  flex: 1;
  background-color: ${COLORS.purple};
`;

const Header = styled.View`
  background-color: ${COLORS.purple};
  padding: 20px;
  padding-bottom: 25px;
`;

const TopIcons = styled.View`
  flex-direction: row;
  justify-content: space-between;
  margin-bottom: 30px;
  align-items: center;
`;

const UserCircle = styled.TouchableOpacity`
  width: 45px;
  height: 45px;
  background-color: rgba(255, 255, 255, 0.2);
  border-radius: 22.5px;
  justify-content: center;
  align-items: center;
`;

const HeaderRightIcons = styled.View`
  flex-direction: row;
  gap: 20px;
`;

const Greeting = styled.Text`
  color: #fff;
  font-size: 18px;
  font-weight: bold;
`;

const ContentScroll = styled.ScrollView`
  background-color: ${COLORS.background};
`;

const Section = styled.TouchableOpacity`
  padding: 20px;
`;

const SectionHeader = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const SectionTitle = styled.Text`
  font-size: 18px;
  font-weight: 600;
  color: ${COLORS.textPrimary};
`;

const BalanceText = styled.Text`
  font-size: 18px;
  font-weight: bold;
  margin-top: 12px;
  color: ${COLORS.textPrimary};
`;

const ActionScroll = styled.ScrollView.attrs({
  horizontal: true,
  showsHorizontalScrollIndicator: false,
  contentContainerStyle: { paddingLeft: 20, paddingRight: 10 },
})`
  margin-vertical: 15px;
`;

const ActionItem = styled.View`
  align-items: center;
  margin-right: 15px;
`;

const ActionCircle = styled.TouchableOpacity`
  width: 72px;
  height: 72px;
  background-color: ${COLORS.lightGray};
  border-radius: 36px;
  justify-content: center;
  align-items: center;
  margin-bottom: 8px;
`;

const ActionLabel = styled.Text`
  font-size: 13px;
  font-weight: bold;
  color: ${COLORS.textPrimary};
`;

const MyCardsBtn = styled.TouchableOpacity`
  background-color: ${COLORS.lightGray};
  margin: 20px;
  padding: 16px;
  border-radius: 12px;
  flex-direction: row;
  align-items: center;
`;

const CardText = styled.Text`
  font-size: 14px;
  font-weight: bold;
  margin-left: 12px;
`;

const PromoCard = styled.View`
  background-color: ${COLORS.lightGray};
  margin-horizontal: 20px;
  padding: 18px;
  border-radius: 12px;
  width: 280px;
`;

const PromoText = styled.Text`
  font-size: 14px;
  line-height: 20px;
  color: ${COLORS.textPrimary};
`;

const Divider = styled.View`
  height: 1.5px;
  background-color: ${COLORS.lightGray};
  margin-vertical: 10px;
`;

// --- MENU FLUTUANTE (Destaque da sua solicitação) ---
const FloatingNav = styled.View`
  position: absolute;
  bottom: 40px;
  align-self: center;
  flex-direction: row;
  background-color: #ffffff;
  height: 64px;
  width: 210px;
  border-radius: 32px;
  align-items: center;
  justify-content: space-around;
  padding-horizontal: 8px;
  
  /* Sombra Profissional */
  elevation: 8;
  shadow-color: #000;
  shadow-offset: 0px 4px;
  shadow-opacity: 0.15;
  shadow-radius: 10px;
`;

const NavItemActive = styled.View`
  background-color: ${COLORS.pillActive};
  width: 48px;
  height: 48px;
  border-radius: 24px;
  justify-content: center;
  align-items: center;
`;

// --- Componente App ---
export default function App() {
  const [visible, setVisible] = useState(true);

  return (
    <Container>
      <StatusBar barStyle="light-content" />
      
      <Header>
        <TopIcons>
          <UserCircle><Feather name="user" size={22} color="#fff" /></UserCircle>
          <HeaderRightIcons>
            <Feather name={visible ? "eye" : "eye-off"} size={22} color="#fff" onPress={() => setVisible(!visible)} />
            <Feather name="help-circle" size={22} color="#fff" />
            <MaterialIcons name="person-add-alt-1" size={22} color="#fff" />
          </HeaderRightIcons>
        </TopIcons>
        <Greeting>Olá, Iara Lima</Greeting>
      </Header>

      <ContentScroll>
        {/* Conta */}
        <Section>
          <SectionHeader>
            <SectionTitle>Conta</SectionTitle>
            <Feather name="chevron-right" size={20} color={COLORS.textSecondary} />
          </SectionHeader>
          <BalanceText>{visible ? "R$ 1.356,98" : "••••"}</BalanceText>
        </Section>

        {/* Atalhos Rápidos */}
        <ActionScroll>
          <ActionItem><ActionCircle><MaterialCommunityIcons name="pix" size={28} /></ActionCircle><ActionLabel>Pix</ActionLabel></ActionItem>
          <ActionItem><ActionCircle><MaterialIcons name="payments" size={28} /></ActionCircle><ActionLabel>Pagar</ActionLabel></ActionItem>
          <ActionItem><ActionCircle><MaterialCommunityIcons name="bank-transfer" size={28} /></ActionCircle><ActionLabel>Transferir</ActionLabel></ActionItem>
          <ActionItem><ActionCircle><MaterialCommunityIcons name="cash-plus" size={28} /></ActionCircle><ActionLabel>Depositar</ActionLabel></ActionItem>
        </ActionScroll>

        <MyCardsBtn>
          <Feather name="credit-card" size={20} />
          <CardText>Meus cartões</CardText>
        </MyCardsBtn>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingLeft: 20, paddingRight: 20 }}>
          <PromoCard>
            <PromoText><Greeting style={{color: COLORS.purple}}>Novidade!</Greeting> Conheça a ferramenta de Controle de Gastos do Nubank.</PromoText>
          </PromoCard>
        </ScrollView>

        <Divider />

        {/* Cartão de Crédito */}
        <Section>
          <SectionHeader>
            <SectionTitle>Cartão de crédito</SectionTitle>
            <Feather name="chevron-right" size={20} color={COLORS.textSecondary} />
          </SectionHeader>
          <BalanceText style={{fontSize: 14, color: COLORS.textSecondary, marginTop: 8}}>Fatura atual</BalanceText>
          <BalanceText>{visible ? "R$ 1.094,50" : "••••"}</BalanceText>
          <BalanceText style={{fontSize: 14, color: COLORS.textSecondary, fontWeight: 'normal'}}>Limite disponível: R$ 730,00</BalanceText>
        </Section>

        {/* Espaço extra para o menu flutuante não cobrir o conteúdo final */}
        <View style={{height: 120}} />
      </ContentScroll>

      {/* MENU FLUTUANTE (BOTTOM TAB) */}
      <FloatingNav>
        <TouchableOpacity>
          <NavItemActive>
            <MaterialCommunityIcons name="swap-vertical" size={26} color={COLORS.purple} />
          </NavItemActive>
        </TouchableOpacity>
        
        <TouchableOpacity>
          <MaterialCommunityIcons name="currency-usd" size={26} color={COLORS.textSecondary} />
        </TouchableOpacity>
        
        <TouchableOpacity>
          <Feather name="shopping-bag" size={24} color={COLORS.textSecondary} />
        </TouchableOpacity>
      </FloatingNav>
    </Container>
  );
}


