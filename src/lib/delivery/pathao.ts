import axios from "axios";

export async function createPathaoDelivery(order: any) {
  const tokenRes = await axios.post(
    `${process.env.PATHAO_BASE_URL}/aladdin/api/v1/issue-token`,
    {
      client_id: process.env.PATHAO_CLIENT_ID,
      client_secret: process.env.PATHAO_CLIENT_SECRET,
      username: process.env.PATHAO_USERNAME,
      password: process.env.PATHAO_PASSWORD,
    }
  );

  const token = tokenRes.data.access_token;

  const res = await axios.post(
    `${process.env.PATHAO_BASE_URL}/aladdin/api/v1/orders`,
    {
      recipient_name: order.user.name,
      recipient_phone: order.user.phone,
      recipient_address: order.shippingAddress,
      amount_to_collect: order.paymentMethod === "COD" ? order.totalAmount : 0,
      item_quantity: order.items.length,
      item_weight: 1,
    },
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  return {
    trackingId: res.data.data.consignment_id,
    response: res.data,
  };
}
