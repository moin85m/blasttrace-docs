// Sample React + Apollo Web Consumer (Dummy Demo App)
import { gql } from "@apollo/client";

const GET_USER = gql`
  query GetUser($id: ID!) {
    getUser(id: $id) {
      id
      email
      balance
    }
  }
`;

export function Checkout({ user }: { user: { email: string; balance: number } }) {
  fetch("/api/v1/user");
  return `Balance for ${user.email}: $${user.balance}`;
}
