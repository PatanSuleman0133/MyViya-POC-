import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import MyAccountScreenDropCard from "../../src/Components/MyAccountScreenDropCard";

const props = {
    logo: { uri: 'https://example.com/image1.png' },
    text: "demo",
    options: ['option1', 'option2', 'option3'],
};

describe('MyAccountScreenDropCard component', () => {
    it('for snapshot',()=>{
        render(<MyAccountScreenDropCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering', () => {
        render(<MyAccountScreenDropCard {...props} />);
        expect(screen.getByTestId('myaccountscreen-drop')).toBeTruthy();
        expect(screen.getByText('Switch your account statement')).toBeTruthy();
        expect(screen.getByText('demo')).toBeTruthy();
    });
    it('for image rendering', () => {
        render(<MyAccountScreenDropCard {...props} />);
        const cusImage = screen.getByTestId('myaccountscreen-logo');
        expect(cusImage.props.source).toEqual(props.logo);
    });

    it('toggles the dropdown visibility on press', () => {
        const { getByText, queryByText } = render(
            <MyAccountScreenDropCard {...props} />
        );

        const dropdownButton = getByText('demo');
        fireEvent.press(dropdownButton);

        expect(getByText('option1')).toBeTruthy();
        expect(getByText('option2')).toBeTruthy();
        expect(getByText('option3')).toBeTruthy();

        fireEvent.press(dropdownButton);
        expect(queryByText('option1')).toBeNull();
    });

    it('updates the selected option on selecting an option', () => {
        const { getByText, queryByText } = render(
            <MyAccountScreenDropCard {...props} />
        );

        const dropdownButton = getByText('demo');
        fireEvent.press(dropdownButton);

        const option = getByText('option2');
        fireEvent.press(option);

        expect(getByText('option2')).toBeTruthy();


        expect(queryByText('option1')).toBeNull();
        expect(queryByText('option3')).toBeNull();
    });

});