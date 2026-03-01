import axios from "axios";

export async function createSteadfastDelivery(order: any) {
  const res = await axios.post(
    `${process.env.STEADFAST_BASE_URL}/create_order`,
    {
      invoice: order.orderNumber,
      recipient_name: order.user.name,
      recipient_phone: order.user.phone,
      recipient_address: order.shippingAddress,
      cod_amount: order.paymentMethod === "COD" ? order.totalAmount : 0,
    },
    {
      headers: {
        "Api-Key": process.env.STEADFAST_API_KEY!,
        "Secret-Key": process.env.STEADFAST_SECRET_KEY!,
      },
    }
  );

  return {
    trackingId: res.data.consignment_id,
    response: res.data,
  };
}
