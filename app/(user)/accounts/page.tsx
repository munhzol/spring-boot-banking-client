"use client";
import { apiJson } from "@/lib/api";
import Link from "next/link";
import { useEffect, useState } from "react";

interface Account {
  id: string;
  accountNo: string;
  accountType: string;
  balance: number;
  createdAt: string;
}

const AccountsPage = () => {
  const [userAccounts, setUserAccounts] = useState<Account[]>([]);

  useEffect(() => {
    // Fetch accounts data from an API or database here
    // For now, we'll use static data

    console.log("Fetching accounts data...");

    const getData = async () => {
      const res = await apiJson<Account[]>("/accounts", {
        method: "GET",
      });

      setUserAccounts(res);
      // console.log("Accounts response:", res);
    };
    getData();
  }, []);

  return (
    <div>
      <h2>Your Accounts:</h2>
      <Link href="/accounts/create">Create Account</Link>
      <div>
        {userAccounts.map((account) => (
          <div key={account.id} className="my-8">
            <div className="bg-gray-400 font-bold p-2 flex justify-between">
              <span>Account No: {account.accountNo}</span>
              <span>
                Created At: {new Date(account.createdAt).toLocaleDateString()}
              </span>
            </div>
            <div className="bg-white p-2 flex justify-between">
              <span>{account.accountType}</span>
              <span className="ml-4">${account.balance}</span>
              <span>
                <Link href={`/accounts/${account.id}`}>View Details</Link>
              </span>
            </div>
            {/* Created At: {new Date(account.createdAt).toLocaleDateString()} -
            Account No:
            {account.accountNo} - {account.accountType} - ${account.balance} */}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AccountsPage;
