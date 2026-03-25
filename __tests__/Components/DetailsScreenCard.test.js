import React from "react";
import { render,screen} from "@testing-library/react-native";
import DetailsScreenCard from "../../src/Components/DetailsScreenCard";

const props={
    image: { uri: 'https://example.com/reel-image.png' },
    data:{
        title:'suleman',
        body1:'body1',
        body2:'body2',
        total:'45',
    },
};

describe('DetailsScreenCard component',()=>{
    it('for snapshot',()=>{
        render(<DetailsScreenCard {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<DetailsScreenCard {...props}/>);
        expect(screen.getByText('suleman')).toBeTruthy();
        expect(screen.getByText('body1')).toBeTruthy();
        expect(screen.getByText('body2')).toBeTruthy();
        expect(screen.getByText('45')).toBeTruthy();
    });
    it('for rendering the image',()=>{
        render(<DetailsScreenCard {...props}/>);
        const cusImage=screen.getByTestId('image');
        expect(cusImage.props.source).toEqual(props.image);
    });
});