import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogOut, Play } from "lucide-react";

const Homepage = () => {
  return (
    <div className="w-full m-2">
      <div className="flex  justify-between gap-5 text-black">
        <h1 className="text-2xl font-bold p-2 ">Overview</h1>
        <Button variant="outline">
          <LogOut /> Logout
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4">
          <h2 className="text-lg font-semibold mb-2">Current Balance</h2>
          <p className="text-2xl font-bold">$12,345.67</p>
        </Card>
        <Card className="p-4">
          <h2 className="text-lg font-semibold mb-2">Income</h2>
          <p className="text-2xl font-bold">$1,234.56</p>
        </Card>
        <Card className="p-4">
          <h2 className="text-lg font-semibold mb-2">Expenses</h2>
          <p className="text-2xl font-bold">$5,678.90</p>
        </Card>
      </div>
      <div className="grid grid-flow-col grid-rows-3 gap-4 m-2">
        <Card className="p-4 row-span-3">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold mb-2">Pots</h2>
            <div className="flex flex-row items-center gap-2">
              <p className="text-sm text-muted-foreground">
                See details <Play size={12} />
              </p>
            </div>
          </div>
          <Card className="p-2 mb-2"></Card>
        </Card>
      </div>
    </div>
  );
};

export default Homepage;
