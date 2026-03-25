import React from "react";
import { render, fireEvent, screen } from '@testing-library/react-native';
import ActorCard from "../../src/Components/ActorCard";
import { DefaultActor } from "../../src/Assets/ImagesURLS";


describe('ActorCard Component', () => {
    const mockOnPress = jest.fn();
    it("matches the snapshot", () => {
        const tree = render(<ActorCard />).toJSON();
        expect(tree).toMatchSnapshot();
    });
    it('renders correctly with default props', () => {
        render(<ActorCard onPress={mockOnPress} />);
        const defaultText = screen.getByText('Artist 1');
        expect(defaultText).toBeTruthy();

        const image = screen.getByTestId('actor-image');
        expect(image.props.source).toBe(DefaultActor);
    });

    it('renders with custom props', () => {
        const customImage = { uri: 'https://example.com/actor.png' };
        const customName = 'Actor Name';

        render(
            <ActorCard image={customImage} name={customName} onPress={mockOnPress} />
        );

        const name = screen.getByText(customName);
        expect(name).toBeTruthy();

        const image = screen.getByTestId('actor-image');
        expect(image.props.source).toBe(customImage);
    });

    it('handles onPress event', () => {
        render(<ActorCard onPress={mockOnPress} />);

        const touchable = screen.getByTestId('actor-card');
        fireEvent.press(touchable);

        expect(mockOnPress).toHaveBeenCalled();
    });
});

