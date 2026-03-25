import React from "react";
import { fireEvent, render,screen } from "@testing-library/react-native";
import LiveTvCard from "../../src/Components/LiveTvCard";
import { Free,Lable,Play } from "../../src/Assets/ImagesURLS";

const mockOnpress=jest.fn();
describe('LiveTvCard component',()=>{
    it('for snapshot',()=>{
        render(<LiveTvCard onPress={mockOnpress}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for Rendering',()=>{
        render(<LiveTvCard onPress={mockOnpress}/>);
        expect(screen.getByText('Watch Live TV')).toBeTruthy();
        expect(screen.getByText('Local Channels + Artist Content')).toBeTruthy();     
    });
    it('for Rendering image',()=>{
        render(<LiveTvCard onPress={mockOnpress}/>);
        const cusImage=screen.getByTestId('image');
        const cusImage1=screen.getByTestId('image1');
        const cusImage2=screen.getByTestId('image2');

        expect(cusImage.props.source).toBe(Lable);
        expect(cusImage1.props.source).toBe(Free);
        expect(cusImage2.props.source).toBe(Play);
    });
    it('handle onPress',()=>{
        render(<LiveTvCard onPress={mockOnpress}/>);
        fireEvent.press(screen.getByTestId('live-tv-card'));
        expect(mockOnpress).toHaveBeenCalled();
    });
});