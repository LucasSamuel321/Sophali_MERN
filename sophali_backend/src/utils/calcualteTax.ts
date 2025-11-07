import Stripe from "stripe";


export const calculate_tax = async (orderAmount: number, currency: string, stripe: Stripe, merchant_data: any ) => {
    const taxCalculation = await stripe.tax.calculations.create({
      currency,
      customer_details: {
        address: {
          line1: merchant_data.streetNumber + " " +
            merchant_data.streetDirection + " " + 
            merchant_data.streetName,
          city: merchant_data.city,
          state: merchant_data.state,
          postal_code: merchant_data.zipCode,
          country: "US",
        },
        address_source: "shipping",
      },
      line_items: [
        {
          amount: orderAmount,
          reference: "ProductRef",
          tax_behavior: "exclusive",
          tax_code: "txcd_30011000"
        }
      ],
    });
  
    return taxCalculation;
};

