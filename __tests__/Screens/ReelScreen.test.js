import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import ReelScreen from "../../src/Screens/LocalScreens/ReelScreen";
import { Provider } from "react-redux";
import store from "../../src/Saga/Store";
import { Video, VideoOPtions, VideoTrack, WhiteBack } from "../../src/Assets/ImagesURLS";

// Mock navigation
const mockNavigation = {
  goBack: jest.fn(), // Mock the goBack method
};

describe('ReelScreen screen', () => {
  const renderComponent = () =>
    render(
      <Provider store={store}>
        <ReelScreen navigation={mockNavigation} />
      </Provider>
    );

  beforeEach(() => {
    jest.clearAllMocks(); // Clear mocks before each test
  });
  it('for snap shot',()=>{
    renderComponent();
    expect(screen.toJSON()).toMatchSnapshot();
  });

  it('renders the ReelScreen component', () => {
    renderComponent();
    expect(screen.getByTestId('reel-screen')).toBeTruthy();
  });

  it('renders all images with correct sources', () => {
    renderComponent();
    expect(screen.getByTestId('back-icon').props.source).toBe(WhiteBack);
    expect(screen.getByTestId('video-image').props.source).toBe(Video);
    expect(screen.getByTestId('video-option').props.source).toBe(VideoOPtions);
    expect(screen.getByTestId('video-track').props.source).toBe(VideoTrack);
  });

  it('navigates back when the back button is pressed', () => {
    renderComponent();
    fireEvent.press(screen.getByTestId('back-icon')); 
    expect(mockNavigation.goBack).toHaveBeenCalledTimes(1);
  });
});
