import React from "react";
import { render, fireEvent, screen } from "@testing-library/react-native";
import ArtistAudioScreen from "../../src/Screens/LocalScreens/ArtistAudioScreen";

jest.mock('../../src/Components/AudioScreenCard', () => jest.fn(() => null));
jest.mock('../../src/Components/AudioSongsQueue', () => jest.fn(() => null));
jest.mock('../../src/Assets/ImagesURLS', () => ({
  MusicBG: 'mock-music-bg',
  MusicFrame: 'mock-music-frame',
  MusicLogo: 'mock-music-logo',
  MusicTrack: 'mock-music-track',
  Up: 'mock-up-icon',
  Down: 'mock-down-icon',
  Clock: 'mock-clock-icon',
  SongQueueImage: 'mock-song-queue-image',
}));

describe('ArtistAudioScreen', () => {
  const renderComponent = (song) =>
    render(
      <ArtistAudioScreen
        route={{ params: { song } }}
      />
    );
  it('for snapshot',()=>{
    renderComponent('Test Song');
    expect(screen.toJSON()).toMatchSnapshot();
  });

  it('renders the ArtistAudioScreen component properly', () => {
    const { getByTestId, getByText } = renderComponent('Test Song');
    expect(getByTestId('audio-screen')).toBeTruthy();
    expect(getByText('Test Song')).toBeTruthy();
    expect(getByText('Viya')).toBeTruthy();
  });

  it('displays the default song when no song is provided', () => {
    const { getByText } = renderComponent(null);
    expect(getByText('Unknown Song')).toBeTruthy();
  });

  it('renders all images with the correct sources', () => {
    const { getByTestId } = renderComponent('Test Song');
    expect(getByTestId('music-track').props.source).toBe('mock-music-track');
    expect(getByTestId('frame-image').props.source).toBe('mock-music-frame');
    expect(getByTestId('toggle-icon').props.source).toBe('mock-up-icon');
  });

  it('toggles visibility and updates the animated position', () => {
    const { getByTestId, getByText } = renderComponent('Test Song');
    const toggleButton = getByTestId('toggle-button');

    expect(getByText('Test Song')).toBeTruthy();

    fireEvent.press(toggleButton);
    expect(getByTestId('toggle-icon').props.source).toBe('mock-down-icon'); 
  });
});
