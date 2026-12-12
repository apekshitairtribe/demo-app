// Where the online store lives. Both values are PUBLIC on purpose:
// anyone can see them in the page, and that's fine. The store's rules
// (set up in Supabase) only let a request see or change the one trip
// whose code it sends. Never put a "secret" or "service_role" key here.

const CONFIG = {
  supabaseUrl: "https://wgnndispvcasncrgyzfu.supabase.co",
  publishableKey: "sb_publishable_lo1lfydO02iIwSlWucLF3w_c5AGqpTI",
};
