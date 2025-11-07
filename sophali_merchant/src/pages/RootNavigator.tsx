import { NavigationContainer } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { NavigationProvider } from '../context/NavigationContext'
import { NotificationProvider } from '../context/NotificationContext'
import { useResponsive } from '../hooks/useResponsive'

// Auth and misc screens (existing components)
import Dashboard from '../pages/Dashboard'
import KOB from './KOB'
import LoginScreen from './Login/login'
import Menu from './Menu'
import Promotions from './Promotions'
import RegisterScreen from './Register'
import FoodTruck from './FoodTruck'

const Stack = createStackNavigator()


export default function RootNavigator() {
	const { isTablet } = useResponsive();
	
	return (
		<NavigationProvider>
			<NotificationProvider>
				<NavigationContainer>
					
					<Stack.Navigator 
						screenOptions={{ 
							headerShown: false,
							// Add responsive styling for stack screens
							cardStyle: {
								backgroundColor: '#ffffff',
							},
							// Optimize transitions for tablets
							transitionSpec: {
								open: {
									animation: 'timing',
									config: {
										duration: isTablet ? 300 : 250,
									},
								},
								close: {
									animation: 'timing',
									config: {
										duration: isTablet ? 300 : 250,
									},
								},
							},
						}} 
						initialRouteName="Login"
					>
						<Stack.Screen name="Login" component={LoginScreen} />
						<Stack.Screen name="Register" component={RegisterScreen} />
						<Stack.Screen name="Dashboard" component={Dashboard} />
						<Stack.Screen name="Menu" component={Menu} />
						<Stack.Screen name="KOB" component={KOB} />
						<Stack.Screen name="Promotions" component={Promotions} />
						<Stack.Screen name="Logout" component={LoginScreen} />
						<Stack.Screen name="FoodTruck" component={FoodTruck} />
					</Stack.Navigator>
				</NavigationContainer>
			</NotificationProvider>
		</NavigationProvider>
	)
}


