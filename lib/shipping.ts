import { getIncoterm, getShippingSettings, getShippingZone } from "@/lib/data";
import type { IncotermCode, Region, ShippingMode } from "@/types";

export interface ShippingEstimate {
  grossWeightKg: number;
  inlandINR: number;
  freightINR: number;
  insuranceINR: number;
  totalINR: number;
  transitDays?: string;
  port?: string;
}

interface EstimateInput {
  netWeightKg: number;
  goodsINR: number;
  region?: Region;
  mode: ShippingMode;
  incoterm: IncotermCode;
}

/** Static shipping estimate; costs the buyer pays directly are 0. */
export function estimateShipping({
  netWeightKg,
  goodsINR,
  region,
  mode,
  incoterm,
}: EstimateInput): ShippingEstimate {
  const settings = getShippingSettings();
  const { includes } = getIncoterm(incoterm);
  const grossWeightKg = Math.ceil(netWeightKg * settings.packagingFactor);
  const zone = region ? getShippingZone(region) : undefined;
  const rate = zone?.rates[mode];

  const inlandINR = includes.inland
    ? Math.max(settings.inlandMinINR, Math.round(grossWeightKg * settings.inlandPerKgINR))
    : 0;
  const freightINR =
    includes.freight && rate ? Math.max(rate.minINR, Math.round(grossWeightKg * rate.perKgINR)) : 0;
  const insuranceINR = includes.insurance
    ? Math.round((goodsINR + freightINR) * settings.insuranceRate)
    : 0;

  return {
    grossWeightKg,
    inlandINR,
    freightINR,
    insuranceINR,
    totalINR: inlandINR + freightINR + insuranceINR,
    transitDays: includes.freight ? rate?.transitDays : undefined,
    port: zone?.port,
  };
}
