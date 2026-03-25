import React from "react";
import { render,screen,fireEvent} from "@testing-library/react-native";
import TransactionScreenBillDataMini from "../../src/Components/TransactionScreenBillDataMini";

const mockOnPress=jest.fn();
const props={
  image: { uri: 'https://example.com/image1.png' },
  month:'month',
  amount:'23',
  duedate:"duedate",
  onPress:mockOnPress,
};
describe('TransactionScreenBillDataMini component',()=>{
    it('for snapshot',()=>{
        render(<TransactionScreenBillDataMini {...props}/>);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it('for rendering',()=>{
        render(<TransactionScreenBillDataMini {...props} />);
        expect(screen.getByTestId('transaction-mini-card')).toBeTruthy();
        expect(screen.getByText('Month')).toBeTruthy();
        expect(screen.getByText('Amount')).toBeTruthy();
        expect(screen.getByText('Due Date')).toBeTruthy();
        expect(screen.getByText('month')).toBeTruthy();
        expect(screen.getByText('23')).toBeTruthy();
        expect(screen.getByText('duedate')).toBeTruthy();
    });
    it('for image rendering',()=>{
        render(<TransactionScreenBillDataMini {...props}/>);
        expect(screen.getByTestId('mini-data-image').props.source).toBe(props.image);
    });
    it('handle onpress',()=>{
        render(<TransactionScreenBillDataMini {...props}/>);
        fireEvent.press(screen.getByTestId('transaction-mini-card'));
        expect(mockOnPress).toHaveBeenCalled();
    });
});