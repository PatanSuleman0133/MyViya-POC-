import React from "react";
import { render,screen } from "@testing-library/react-native";
import ChatScreen from "../../src/Screens/MenuScreens/ChatScreen";

describe('ChatScreen screen',()=>{
    it('for snapshot',()=>{
        render(<ChatScreen/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<ChatScreen/>);
        expect(screen.getByTestId('chat-screen')).toBeTruthy();
        expect(screen.getByTestId('progress-card')).toBeTruthy();
    });
});
