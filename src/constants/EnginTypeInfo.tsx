export const listTypeEngins = {
  //it really obligatory to make that automated
  Camions: [
    "KOM 306",
    "KOM 311",
    "KOM 313",
    "KOM 314",
    "KOM 316",
    "KOM 318",
    "KOM 319",
    "KOM 320",
    "KOM 321",
    "KOM 324",
    "KOM 328",
  ],
  Niveleuse: ["NIV-90"],
  D9: ["D9-400", "D9-403", "D9-406", "D9-407", "D9-408", "D9-413", "D9-499"],
  D11: [
    "D11-710",
    "D11-717",
    "D11-718",
    "D11-719",
    "D11-725",
    "D11-728",
    "D11-731",
    "D11-738",
  ],
  Chargeuse: ["CH-HITACHI"],
  Sondeuse: ["SON-CAT", "SON-SKF 1", "SON-SKF 2"],
} as const;

export type typeEngin = keyof typeof listTypeEngins;
