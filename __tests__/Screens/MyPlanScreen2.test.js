import React from "react";
import { render, screen, fireEvent } from "@testing-library/react-native";
import MyPlanScreen2 from "../../src/Screens/MenuScreens/MyPlanScreen2";
import { Provider } from "react-redux";
import { createStore } from "redux";

jest.mock("@react-navigation/native", () => ({
  useNavigation: () => ({
    navigate: mockNavigate,
  }),
}));

const mockNavigate = jest.fn();

const mockState = {};
const mockReducer = (state = mockState) => state;

describe("MyPlanScreen2 screen", () => {
  const route = {
    params: {
      details: {
        service: "demoService",
        accountNumber: "123456",
        planRate: "$10/month",
        planDiscrip: "This is a sample plan description",
        total: "$50",
        serviceAccounts: "Internet, Cable",
      },
    },
  };

  const renderComponent = () =>
    render(
      <Provider store={createStore(mockReducer)}>
        <MyPlanScreen2 route={route} navigation={{ navigate: mockNavigate }} />
      </Provider>
    );

  beforeEach(() => {
    jest.clearAllMocks();
  });
  it('for snapshot', () => {
    renderComponent();
    expect(screen.toJSON()).toMatchSnapshot();
  });

  it("renders correctly", () => {
    renderComponent();
    expect(screen.getByText("demoService")).toBeTruthy();
    expect(screen.getByText("123456")).toBeTruthy();
    expect(screen.getByText("$10/month")).toBeTruthy();
    expect(screen.getByText("This is a sample plan description")).toBeTruthy();
    expect(screen.getByText("Internet, Cable")).toBeTruthy();
    expect(screen.getByText("$50")).toBeTruthy();
    expect(screen.getByText("My Bills")).toBeTruthy();
    expect(screen.getByText("Latest Invoice")).toBeTruthy();
    expect(screen.getByText("Pay Bill")).toBeTruthy();
  });

  it("navigates to MyBill screen when 'My Bills' card is pressed", () => {
    renderComponent();
    fireEvent.press(screen.getByText("My Bills"));
    expect(mockNavigate).toHaveBeenCalledWith("Tab", { screen: "MyBill" });
  });

  it("navigates to PayBill2 screen when 'Pay Bill' button is pressed", () => {
    renderComponent();
    fireEvent.press(screen.getByText("Pay Bill"));
    expect(mockNavigate).toHaveBeenCalledWith("PayBill2");
  });

  it("renders the invoice card but does not have an interaction for Latest Invoice", () => {
    renderComponent();
    const latestInvoiceCard = screen.getByText("Latest Invoice");
    expect(latestInvoiceCard).toBeTruthy();
  });
});
