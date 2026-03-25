import React from "react";
import { render,screen,fireEvent } from "@testing-library/react-native";
import HomeScreen from "../../src/Screens/MenuScreens/HomeScreen";
import { Provider } from "react-redux";
import store from "../../src/Saga/Store";

jest.mock("@react-navigation/native", () => ({
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));
const mockNavigate=jest.fn();

describe('HomeScreen screen',()=>{
    beforeEach(() => {
        jest.clearAllMocks();
    });
    const renderComponent=()=>
        render(
            <Provider store={store}>
                <HomeScreen navigation={{navigate:mockNavigate}}/>
            </Provider>
        );
    it('for snapshot',()=>{
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        renderComponent();
        expect(screen.getByTestId('home-screen')).toBeTruthy();
        const scrollCards=screen.getAllByTestId('menuscree-Scroll');
        expect(scrollCards.length).toBe(4);
        const menuCards=screen.getAllByTestId('menuscree-Menucard');
        expect(menuCards.length).toBe(5);
        expect(screen.getByTestId('menuscreen-Banner')).toBeTruthy();
        expect(screen.getByTestId('menuscreen-Billcard')).toBeTruthy();
        expect(screen.getAllByText('INTERNET-56295')).toBeTruthy();
        expect(screen.getAllByText('Active')).toBeTruthy();
        expect(screen.getAllByText('$13.49')).toBeTruthy();
        expect(screen.getByText('Store Location')).toBeTruthy();
        expect(screen.getByText('Promotions')).toBeTruthy();
        expect(screen.getByText('Watch    Live TV')).toBeTruthy();
        expect(screen.getByText('Live    Events')).toBeTruthy();
    });
    it('updates pagination dots on scroll', () => {
        const { getByTestId, rerender } = renderComponent();
        const scrollView = getByTestId('scroll-view');
    
        fireEvent.scroll(scrollView, {
          nativeEvent: { contentOffset: { x: 0 } },
        });
        renderComponent();
    
        const activeDot = getByTestId('dot-active');
        expect(activeDot).toHaveStyle({ backgroundColor: '#FF8300' });
      });
    it('for navigation to store location',()=>{
        renderComponent();
        fireEvent.press(screen.getByText('Store Location'));
        expect(mockNavigate).toHaveBeenCalledWith('StoreLocationScreen');
    });
    it('for navigation to pay bill',()=>{
        renderComponent();
        fireEvent.press(screen.getByTestId('menuscreen-Billcard'));
        expect(mockNavigate).toHaveBeenCalledWith('PayBill2');
    });
    it('for navigation to promotions',()=>{
        renderComponent();
        fireEvent.press(screen.getByText('Promotions'));
        expect(mockNavigate).toHaveBeenCalledWith('Promotions');
    });
    it('for navigation to live tv',()=>{
        renderComponent();
        fireEvent.press(screen.getByText(' Watch    Live TV'));
        expect(mockNavigate).toHaveBeenCalledWith('LocalContent');
    });
    it('for navigation to local event',()=>{
        renderComponent();
        fireEvent.press(screen.getByText(' Local   Events'));
        expect(mockNavigate).toHaveBeenCalledWith('LocalEvents');
    });
    it('for navigation to live events',()=>{
        renderComponent();
        fireEvent.press(screen.getByText(' Live    Events'));
        expect(mockNavigate).toHaveBeenCalledWith('LiveEvents');
    });

});