"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link2, QrCode, IndianRupee, Clock } from "lucide-react";
import { apiGet } from "@/lib/api";

interface PaymentDetail {
  id: string;
  vpa: string;
  payee_name: string;
  amount: number;
  type: string;
  status: string;
  created_at: string;
  transaction_ref: string;
}

export default function DashboardPage() {
  const [payments, setPayments] = useState<PaymentDetail[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiGet<PaymentDetail[]>("/payments/?limit=10")
      .then(setPayments)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const totalLinks = payments.filter((p) => p.type === "LINK").length;
  const totalQR = payments.filter((p) => p.type === "QR").length;
  const totalAmount = payments.reduce((sum, p) => sum + p.amount, 0);
  const activeCount = payments.filter((p) => p.status === "ACTIVE").length;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Payment Links
            </CardTitle>
            <Link2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalLinks}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              QR Codes
            </CardTitle>
            <QrCode className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalQR}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Amount
            </CardTitle>
            <IndianRupee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ₹{totalAmount.toLocaleString("en-IN")}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Links
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCount}</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Payments</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-muted-foreground">Loading...</p>
          ) : payments.length === 0 ? (
            <p className="text-muted-foreground">
              No payment links generated yet. Create one from the sidebar.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left">
                    <th className="pb-3 font-medium text-muted-foreground">Ref</th>
                    <th className="pb-3 font-medium text-muted-foreground">VPA</th>
                    <th className="pb-3 font-medium text-muted-foreground">Amount</th>
                    <th className="pb-3 font-medium text-muted-foreground">Type</th>
                    <th className="pb-3 font-medium text-muted-foreground">Status</th>
                    <th className="pb-3 font-medium text-muted-foreground">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {payments.map((p) => (
                    <tr key={p.id} className="border-b last:border-0">
                      <td className="py-3 font-mono text-xs">{p.transaction_ref}</td>
                      <td className="py-3">{p.vpa}</td>
                      <td className="py-3">₹{p.amount.toLocaleString("en-IN")}</td>
                      <td className="py-3">
                        <Badge variant="secondary">{p.type}</Badge>
                      </td>
                      <td className="py-3">
                        <Badge
                          variant={p.status === "ACTIVE" ? "default" : "secondary"}
                          className={
                            p.status === "ACTIVE"
                              ? "bg-green-100 text-green-800 hover:bg-green-100"
                              : p.status === "EXPIRED"
                              ? "bg-red-100 text-red-800 hover:bg-red-100"
                              : ""
                          }
                        >
                          {p.status}
                        </Badge>
                      </td>
                      <td className="py-3 text-muted-foreground">
                        {new Date(p.created_at).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
