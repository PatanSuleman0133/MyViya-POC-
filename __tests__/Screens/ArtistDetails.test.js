import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import ArtistDetails from "../../src/Screens/LocalScreens/ArtistDetails";
import { useDispatch } from "react-redux";
import { createStore } from "redux";
import { Provider } from "react-redux";
import { fetchDataRequest } from "../../src/Saga/Actions";

jest.mock("../../src/Saga/Actions", () => ({
    fetchDataRequest: jest.fn(),
}));

jest.mock('react-redux', () => ({
    ...jest.requireActual('react-redux'),
    useDispatch: jest.fn(),
}));
jest.mock("@react-navigation/native", () => ({
    useNavigation: () => ({
        navigate: mockNavigate,
    }),
}));

const mockOnPress = jest.fn();
const mockNavigate = jest.fn();
const mockState = {
    ArtistData: {
        artistdata: {
            name: "name",
            fullName: 'fullname',
            hashTag1: "1hash",
            hashTag2: "2hash",
            body: "body",
            body2: 'body2',
            body3: 'body3',
            body4: 'body4',
            body5: 'body5',
            song: 'songs'
        },
        loading: false,
    },
};


const mockReducer = (state = mockState) => state;

describe('ArtistDetails screen',()=>{
    let mockDispatch;

    beforeEach(() => {
        mockDispatch = jest.fn();
        useDispatch.mockReturnValue(mockDispatch);
    });
    const renderComponent=()=>
        render(
            <Provider store={createStore(mockReducer)}>
                <ArtistDetails navigation={{navigate:mockNavigate}}/>
            </Provider>
        );
    it('for snapshot',()=>{
        renderComponent();
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        renderComponent();
        expect(screen.getByTestId('artist-details')).toBeTruthy();
    });
    it('for rendering correct number of component',()=>{
        renderComponent();
        const cards=screen.getAllByTestId('artist-details-card');
        const options=screen.getAllByTestId('artist-options');
        const reelCard=screen.getAllByTestId('artist-reel');

        expect(cards.length).toBe(1);
        expect(options.length).toBe(1);
        expect(reelCard.length).toBe(3);

    });
    it("dispatches fetchDataRequest on mount", () => {
        renderComponent();
        expect(mockDispatch).toHaveBeenCalledWith(fetchDataRequest());
    });
    it("shows loading indicator when loading is true", () => {
        const loadingState = {
            ...mockState,
            ArtistData: {
                ...mockState.ArtistData,
                loading: true,
            },
        };
        const store = createStore(() => loadingState);

        render(
            <Provider store={store}>
                <ArtistDetails navigation={{navigate:mockNavigate}}/>
            </Provider>
        );
        expect(screen.getByTestId("loading-indicator")).toBeTruthy();
    }); 
    it('toggles reel view correctly', () => {
        renderComponent();
        const options = screen.getAllByTestId('artist-options');
        fireEvent.press(options[0]); 
        expect(screen.getAllByTestId('artist-reel').length).toBe(3);
    });
    
    it("toggles music view correctly", () => {
        renderComponent();
        const options = screen.getAllByTestId("artist-options");
        fireEvent.press(options[1]);

        const musicCards = screen.queryAllByTestId("button");
        expect(musicCards.length).toBe(0);
      });

    it('toggles gallery view correctly', () => {
        renderComponent();
        const options = screen.getAllByTestId('artist-options');
        fireEvent.press(options[2]); 
        expect(screen.getAllByTestId('artist-reel').length).toBeGreaterThan(0);
    });
    it('should navigate to hashtag screen when hash tag pressed',()=>{
        renderComponent();
        fireEvent.press(screen.getByText('2hash'));
        expect(mockNavigate).toHaveBeenCalledWith('ArtistHashTag');
    });

    it('navigates to reel screen on reel card press', () => {
        renderComponent();
        const reelCards = screen.getAllByTestId('artist-reel');
        fireEvent.press(reelCards[0]);
        fireEvent.press(reelCards[1]);
        fireEvent.press(reelCards[2]);
        expect(mockNavigate).toHaveBeenCalledWith('ReelScreen');
        expect(mockNavigate).toHaveBeenCalledWith('ReelScreen');
        expect(mockNavigate).toHaveBeenCalledWith('ReelScreen');
    });
    
    it("navigates to ArtistAudioScreen with correct song data", () => {
        renderComponent();
        fireEvent.press(screen.getByTestId('press2'));
        const options = screen.getAllByTestId("artist-options");
        fireEvent.press(options[1]); 
        const musicCards = screen.getAllByTestId("button");
        fireEvent.press(musicCards[0]);
        expect(mockNavigate).toHaveBeenCalledWith("ArtistAudioScreen", { song: "songs" });
    });
    it("navigates to ArtistImageScreen when gallery card is pressed", () => {
        renderComponent();
        fireEvent.press(screen.getByTestId('press3'));
        const options = screen.getAllByTestId("artist-options");
        fireEvent.press(options[2]); 
        const galleryCards = screen.getAllByTestId("artist-reel");
        fireEvent.press(galleryCards[0]);
        expect(mockNavigate).toHaveBeenCalledWith("ArtistImageScreen");
    });
    it('navigates to reel screen on reel card press', () => {
        renderComponent();
        fireEvent.press(screen.getByTestId('press3'));
        const reelCards = screen.getAllByTestId('artist-reel');
        fireEvent.press(reelCards[0]);
        fireEvent.press(reelCards[1]);
        fireEvent.press(reelCards[2]);
        expect(mockNavigate).toHaveBeenCalledWith('ReelScreen');
        expect(mockNavigate).toHaveBeenCalledWith('ReelScreen');
        expect(mockNavigate).toHaveBeenCalledWith('ReelScreen');
    });
    
    

});


