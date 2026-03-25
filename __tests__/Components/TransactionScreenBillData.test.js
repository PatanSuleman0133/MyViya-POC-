import React from "react";
import { render, screen } from "@testing-library/react-native";
import TransactionScreenBillData from "../../src/Components/TransactionScreenBillData";

const mockData = [
    { month: "January", amount: "$200", dueDate: "2024-01-15" },
    { month: "February", amount: "$180", dueDate: "2024-02-15" },
];

const mockImage = { uri: "https://example.com/image.png" };
const mockOnPress = jest.fn();

describe("TransactionScreenBillData Component", () => {
    it('for snapshot',()=>{
        render(<TransactionScreenBillData
            image={mockImage}
            data={mockData}
            onPress={mockOnPress}
        />);
        expect(screen.toJSON()).toMatchSnapshot();
    });
    it("renders the component with data", () => {
        render(
            <TransactionScreenBillData
                image={mockImage}
                data={mockData}
                onPress={mockOnPress}
            />
        );

        expect(screen.getByText("Bills")).toBeTruthy();

        expect(screen.getByText("January")).toBeTruthy();
        expect(screen.getByText("$200")).toBeTruthy();
        expect(screen.getByText("2024-01-15")).toBeTruthy();
        expect(screen.getByText("February")).toBeTruthy();
        expect(screen.getByText("$180")).toBeTruthy();
        expect(screen.getByText("2024-02-15")).toBeTruthy();

        expect(screen.getByTestId("transactionscreen-billdata")).toBeTruthy();
    });

    it("renders the correct number of DataCard components", () => {
        render(
            <TransactionScreenBillData
                image={mockImage}
                data={mockData}
                onPress={mockOnPress}
            />
        );

        const cards = screen.getAllByTestId("transaction-mini-card"); 
        expect(cards.length).toBe(2);

        
        const lines = screen.getAllByTestId("transaction-line"); 
        expect(lines.length).toBe(1); 
    });

    it("handles FlatList's keyExtractor", () => {
        const { getByTestId } = render(
            <TransactionScreenBillData
                image={mockImage}
                data={mockData}
                onPress={mockOnPress}
            />
        );
    
        const flatList = getByTestId("transactionscreen-flatlist"); 
        expect(flatList).toBeTruthy();
        expect(flatList.props.data).toEqual(mockData); 
    });
    
});
