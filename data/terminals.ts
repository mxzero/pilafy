import type { Terminal, TerminalType } from '@/types';

function t(
  id: string,
  name: string,
  type: TerminalType,
  line: string,
  city: string,
  address: string,
  latitude: number,
  longitude: number,
): Terminal {
  return { id, name, type, line, city, address, latitude, longitude };
}

export const TERMINALS: Terminal[] = [
  // LRT-1
  t('lrt1-fpj', 'Fernando Poe Jr.', 'lrt', 'LRT-1', 'Quezon City', 'EDSA, Muñoz', 14.6575, 121.0036),
  t('lrt1-balintawak', 'Balintawak', 'lrt', 'LRT-1', 'Quezon City', 'EDSA, Balintawak', 14.6574, 120.9928),
  t('lrt1-monumento', 'Monumento', 'lrt', 'LRT-1', 'Caloocan', 'MacArthur Highway', 14.6543, 120.9839),
  t('lrt1-5th', '5th Avenue', 'lrt', 'LRT-1', 'Caloocan', '5th Avenue', 14.6444, 120.9836),
  t('lrt1-rpapa', 'R. Papa', 'lrt', 'LRT-1', 'Manila', 'Rizal Avenue', 14.636, 120.9824),
  t('lrt1-abadsantos', 'Abad Santos', 'lrt', 'LRT-1', 'Manila', 'Rizal Avenue', 14.6276, 120.9814),
  t('lrt1-blumentritt', 'Blumentritt', 'lrt', 'LRT-1', 'Manila', 'Rizal Avenue', 14.6226, 120.9828),
  t('lrt1-tayuman', 'Tayuman', 'lrt', 'LRT-1', 'Manila', 'Rizal Avenue', 14.6166, 120.9828),
  t('lrt1-bambang', 'Bambang', 'lrt', 'LRT-1', 'Manila', 'Rizal Avenue', 14.6113, 120.9826),
  t('lrt1-doroteo', 'Doroteo Jose', 'lrt', 'LRT-1', 'Manila', 'Rizal Avenue', 14.6054, 120.982),
  t('lrt1-carriedo', 'Carriedo', 'lrt', 'LRT-1', 'Manila', 'Carriedo, Quiapo', 14.599, 120.9814),
  t('lrt1-central', 'Central Terminal', 'lrt', 'LRT-1', 'Manila', 'Arroceros, Manila City Hall', 14.5928, 120.9816),
  t('lrt1-un', 'United Nations', 'lrt', 'LRT-1', 'Manila', 'Taft Avenue', 14.5824, 120.985),
  t('lrt1-pedrogil', 'Pedro Gil', 'lrt', 'LRT-1', 'Manila', 'Taft Avenue', 14.5766, 120.988),
  t('lrt1-quirino', 'Quirino', 'lrt', 'LRT-1', 'Manila', 'Taft Avenue', 14.5702, 120.9914),
  t('lrt1-vitocruz', 'Vito Cruz', 'lrt', 'LRT-1', 'Manila', 'Taft Avenue, Malate', 14.5634, 120.9948),
  t('lrt1-gilpuyat', 'Gil Puyat', 'lrt', 'LRT-1', 'Pasay', 'Taft Avenue', 14.554, 120.9972),
  t('lrt1-libertad', 'Libertad', 'lrt', 'LRT-1', 'Pasay', 'Taft Avenue', 14.5478, 120.9986),
  t('lrt1-edsa', 'EDSA Taft', 'lrt', 'LRT-1', 'Pasay', 'EDSA corner Taft Avenue', 14.5376, 120.9984),
  t('lrt1-baclaran', 'Baclaran', 'lrt', 'LRT-1', 'Parañaque', 'Taft Avenue Extension', 14.5342, 120.9956),
  t('lrt1-redemptorist', 'Redemptorist-Aseana', 'lrt', 'LRT-1', 'Parañaque', 'Redemptorist Road', 14.525, 120.992),
  t('lrt1-mia', 'MIA', 'lrt', 'LRT-1', 'Parañaque', 'NAIA Road', 14.5168, 120.9935),
  t('lrt1-pitx', 'PITX Station', 'lrt', 'LRT-1', 'Parañaque', 'PITX, Kennedy Highway', 14.5039, 120.9912),
  t('lrt1-ninoy', 'Ninoy Aquino', 'lrt', 'LRT-1', 'Parañaque', 'Ninoy Aquino Avenue', 14.499, 120.9865),
  t('lrt1-drsantos', 'Dr. Santos', 'lrt', 'LRT-1', 'Parañaque', 'Dr. Santos Avenue', 14.484, 120.981),
  t('lrt1-laspinas', 'Las Piñas', 'lrt', 'LRT-1', 'Las Piñas', 'Alabang–Zapote Road', 14.4685, 120.9765),
  t('lrt1-zapote', 'Zapote', 'lrt', 'LRT-1', 'Las Piñas', 'Zapote', 14.464, 120.966),
  t('lrt1-niog', 'Niog', 'lrt', 'LRT-1', 'Bacoor', 'Niog, Bacoor Cavite', 14.429, 120.938),

  // LRT-2
  t('lrt2-recto', 'Recto', 'lrt', 'LRT-2', 'Manila', 'C.M. Recto Avenue', 14.6035, 120.9837),
  t('lrt2-legarda', 'Legarda', 'lrt', 'LRT-2', 'Manila', 'Legarda Street', 14.6008, 120.9936),
  t('lrt2-pureza', 'Pureza', 'lrt', 'LRT-2', 'Manila', 'Ramon Magsaysay Blvd', 14.6016, 121.0051),
  t('lrt2-vmapa', 'V. Mapa', 'lrt', 'LRT-2', 'Manila', 'Ramon Magsaysay Blvd', 14.6041, 121.0172),
  t('lrt2-jruiz', 'J. Ruiz', 'lrt', 'LRT-2', 'San Juan', 'F. Blumentritt', 14.6106, 121.0261),
  t('lrt2-gilmore', 'Gilmore', 'lrt', 'LRT-2', 'Quezon City', 'Gilmore Avenue', 14.6135, 121.0338),
  t('lrt2-bettygo', 'Betty Go-Belmonte', 'lrt', 'LRT-2', 'Quezon City', 'Aurora Boulevard', 14.6186, 121.0437),
  t('lrt2-cubao', 'Araneta Center-Cubao LRT', 'lrt', 'LRT-2', 'Quezon City', 'Aurora Boulevard, Cubao', 14.6194, 121.0511),
  t('lrt2-anonas', 'Anonas', 'lrt', 'LRT-2', 'Quezon City', 'Aurora Boulevard', 14.6278, 121.0625),
  t('lrt2-katipunan', 'Katipunan', 'lrt', 'LRT-2', 'Quezon City', 'Aurora Blvd, Katipunan', 14.6308, 121.0728),
  t('lrt2-santolan', 'Santolan', 'lrt', 'LRT-2', 'Pasig', 'Marcos Highway', 14.622, 121.0859),
  t('lrt2-marikina', 'Marikina-Pasig', 'lrt', 'LRT-2', 'Marikina', 'Marcos Highway', 14.6205, 121.1006),
  t('lrt2-antipolo', 'Antipolo', 'lrt', 'LRT-2', 'Antipolo', 'Masinag, Antipolo', 14.6248, 121.1213),

  // MRT-3
  t('mrt3-north', 'North Avenue', 'mrt', 'MRT-3', 'Quezon City', 'North EDSA', 14.6525, 121.0326),
  t('mrt3-quezon', 'Quezon Avenue', 'mrt', 'MRT-3', 'Quezon City', 'EDSA, Quezon Avenue', 14.6427, 121.0388),
  t('mrt3-kamuning', 'GMA-Kamuning', 'mrt', 'MRT-3', 'Quezon City', 'EDSA, Kamuning', 14.635, 121.0433),
  t('mrt3-cubao', 'Araneta Center-Cubao MRT', 'mrt', 'MRT-3', 'Quezon City', 'EDSA, Cubao', 14.6191, 121.0513),
  t('mrt3-santolan', 'Santolan-Annapolis', 'mrt', 'MRT-3', 'San Juan', 'EDSA, Annapolis', 14.6076, 121.0565),
  t('mrt3-ortigas', 'Ortigas', 'mrt', 'MRT-3', 'Pasig', 'EDSA, Ortigas', 14.5876, 121.0567),
  t('mrt3-shaw', 'Shaw Boulevard', 'mrt', 'MRT-3', 'Mandaluyong', 'EDSA, Shaw Blvd', 14.581, 121.0536),
  t('mrt3-boni', 'Boni', 'mrt', 'MRT-3', 'Mandaluyong', 'EDSA, Boni', 14.5737, 121.0482),
  t('mrt3-guadalupe', 'Guadalupe', 'mrt', 'MRT-3', 'Makati', 'EDSA, Guadalupe', 14.5669, 121.0456),
  t('mrt3-buendia', 'Buendia', 'mrt', 'MRT-3', 'Makati', 'EDSA, Buendia', 14.5544, 121.0347),
  t('mrt3-ayala', 'Ayala', 'mrt', 'MRT-3', 'Makati', 'EDSA, Ayala Center', 14.5491, 121.0277),
  t('mrt3-magallanes', 'Magallanes', 'mrt', 'MRT-3', 'Makati', 'EDSA, Magallanes', 14.5418, 121.0193),
  t('mrt3-taft', 'Taft Avenue', 'mrt', 'MRT-3', 'Pasay', 'EDSA corner Taft', 14.5378, 120.9998),

  // PNR
  t('pnr-tutuban', 'Tutuban', 'train', 'PNR', 'Manila', 'Tutuban Center', 14.6116, 120.9731),
  t('pnr-blumentritt', 'Blumentritt PNR', 'train', 'PNR', 'Manila', 'Blumentritt', 14.6222, 120.9864),
  t('pnr-espana', 'España', 'train', 'PNR', 'Manila', 'España Boulevard', 14.6128, 120.9955),
  t('pnr-santamesa', 'Santa Mesa', 'train', 'PNR', 'Manila', 'Santa Mesa', 14.6008, 121.0108),
  t('pnr-paco', 'Paco', 'train', 'PNR', 'Manila', 'Paco', 14.5802, 120.9978),
  t('pnr-edsa', 'EDSA PNR', 'train', 'PNR', 'Makati', 'EDSA, Magallanes', 14.541, 121.0185),
  t('pnr-fti', 'FTI', 'train', 'PNR', 'Taguig', 'FTI Complex', 14.5078, 121.0396),
  t('pnr-bicutan', 'Bicutan', 'train', 'PNR', 'Parañaque', 'East Service Road', 14.4878, 121.0456),
  t('pnr-sucat', 'Sucat', 'train', 'PNR', 'Muntinlupa', 'Sucat', 14.4518, 121.0498),
  t('pnr-alabang', 'Alabang PNR', 'train', 'PNR', 'Muntinlupa', 'Alabang', 14.4194, 121.0475),

  // Bus terminals
  t('bus-pitx', 'PITX', 'bus', 'Provincial / City Bus', 'Parañaque', 'Parañaque Integrated Terminal Exchange', 14.5039, 120.9912),
  t('bus-araneta', 'Araneta City Bus Port', 'bus', 'Provincial Bus', 'Quezon City', 'Araneta City, Cubao', 14.6209, 121.0534),
  t('bus-victory-cubao', 'Victory Liner Cubao', 'bus', 'Victory Liner', 'Quezon City', 'EDSA, Cubao', 14.6228, 121.0539),
  t('bus-fivestar-cubao', 'Five Star Cubao', 'bus', 'Five Star', 'Quezon City', 'EDSA, Cubao', 14.6236, 121.0544),
  t('bus-esm-cubao', 'ESM Cubao', 'bus', 'ES Transport', 'Quezon City', 'EDSA, Cubao', 14.6244, 121.0548),
  t('bus-victory-pasay', 'Victory Liner Pasay', 'bus', 'Victory Liner', 'Pasay', 'EDSA Extension, Pasay', 14.5372, 120.9928),
  t('bus-victory-caloocan', 'Victory Liner Caloocan', 'bus', 'Victory Liner', 'Caloocan', 'Rizal Avenue Extension', 14.6568, 120.9832),
  t('bus-dangwa', 'Dangwa Terminal', 'bus', 'Provincial Bus', 'Manila', 'Dimasalang, Sampaloc', 14.6158, 120.9896),
  t('bus-sampaloc', 'Sampaloc Bus Terminal', 'bus', 'Provincial Bus', 'Manila', 'Lacson Avenue, Sampaloc', 14.6102, 120.9891),
  t('bus-alabang', 'Alabang South Station', 'bus', 'City / Provincial Bus', 'Muntinlupa', 'South Station, Alabang', 14.4172, 121.0438),
  t('bus-fairview', 'SM Fairview Bus Terminal', 'bus', 'City Bus', 'Quezon City', 'Quirino Highway, Fairview', 14.7338, 121.0596),
  t('bus-turbina', 'Turbina Terminal', 'bus', 'Provincial Bus', 'Calamba', 'Turbina, Calamba Laguna', 14.2118, 121.1654),
  t('bus-bgc', 'BGC Bus McKinley', 'bus', 'BGC Bus', 'Taguig', 'McKinley Parkway, BGC', 14.5512, 121.0476),
  t('bus-shaw', 'Starmall EDSA Shaw', 'bus', 'City Bus', 'Mandaluyong', 'EDSA corner Shaw Blvd', 14.5814, 121.0532),
  t('bus-navotas', 'Navotas Terminal', 'bus', 'City Bus', 'Navotas', 'North Bay Blvd', 14.6572, 120.9468),
  t('bus-valenzuela', 'Valenzuela Gateway', 'bus', 'City / Provincial Bus', 'Valenzuela', 'McArthur Highway, Malanday', 14.7074, 120.9822),
  t('bus-nuvali', 'Nuvali Terminal', 'bus', 'P2P / Provincial', 'Santa Rosa', 'Nuvali, Santa Rosa', 14.2396, 121.0594),
  t('bus-kawit', 'Kawit Terminal', 'bus', 'Provincial Bus', 'Kawit', 'Centennial Road, Kawit Cavite', 14.4442, 120.9046),

  // Tricycle terminals near major interchanges
  t('tri-monumento', 'Monumento Tricycle Terminal', 'tricycle', 'Tricycle', 'Caloocan', 'Monumento Circle', 14.6548, 120.9846),
  t('tri-blumentritt', 'Blumentritt Tricycle Terminal', 'tricycle', 'Tricycle', 'Manila', 'Blumentritt Market', 14.6229, 120.9836),
  t('tri-quiapo', 'Quiapo Tricycle Terminal', 'tricycle', 'Tricycle', 'Manila', 'Quezon Blvd, Quiapo', 14.5986, 120.9838),
  t('tri-baclaran', 'Baclaran Tricycle Terminal', 'tricycle', 'Tricycle', 'Parañaque', 'Baclaran Market', 14.5336, 120.9942),
  t('tri-cubao', 'Farmers Cubao Tricycle', 'tricycle', 'Tricycle', 'Quezon City', 'Farmers Market, Cubao', 14.6202, 121.0522),
  t('tri-katipunan', 'Katipunan Tricycle Terminal', 'tricycle', 'Tricycle', 'Quezon City', 'Katipunan Avenue, Loyola', 14.6372, 121.0746),
  t('tri-guadalupe', 'Guadalupe Tricycle Terminal', 'tricycle', 'Tricycle', 'Makati', 'J.P. Rizal, Guadalupe Nuevo', 14.5662, 121.0442),
  t('tri-makati', 'Makati Palengke Tricycle', 'tricycle', 'Tricycle', 'Makati', 'J.P. Rizal, Poblacion', 14.5678, 121.0274),
  t('tri-pasig', 'Pasig Palengke Tricycle', 'tricycle', 'Tricycle', 'Pasig', 'Kapasigan, Pasig', 14.5608, 121.0768),
  t('tri-marikina', 'Marikina Bayan Tricycle', 'tricycle', 'Tricycle', 'Marikina', 'Marikina City Hall', 14.6504, 121.1028),
  t('tri-fairview', 'Fairview Tricycle Terminal', 'tricycle', 'Tricycle', 'Quezon City', 'Regalado Avenue', 14.7356, 121.0592),
  t('tri-novaliches', 'Novaliches Bayan Tricycle', 'tricycle', 'Tricycle', 'Quezon City', 'Quirino Highway, Novaliches', 14.7228, 121.0216),
  t('tri-alabang', 'Alabang Tricycle Terminal', 'tricycle', 'Tricycle', 'Muntinlupa', 'Alabang Town Center area', 14.4236, 121.0298),
  t('tri-libertad', 'Pasay Libertad Tricycle', 'tricycle', 'Tricycle', 'Pasay', 'Libertad, Pasay', 14.5484, 120.9998),
  t('tri-taguig', 'Tuktukan Tricycle Terminal', 'tricycle', 'Tricycle', 'Taguig', 'Tuktukan, Taguig', 14.5286, 121.0712),
  t('tri-munoz', 'Muñoz Tricycle Terminal', 'tricycle', 'Tricycle', 'Quezon City', 'Roosevelt Avenue, Muñoz', 14.6578, 121.003),

  // Jeepney terminals
  t('jeep-cubao', 'Cubao Jeepney Terminal', 'jeepney', 'Jeepney', 'Quezon City', 'Farmers / EDSA Cubao', 14.6198, 121.0528),
  t('jeep-baclaran', 'Baclaran Jeepney Terminal', 'jeepney', 'Jeepney', 'Parañaque', 'Baclaran, Taft Ext.', 14.5338, 120.995),
  t('jeep-monumento', 'Monumento Jeepney Terminal', 'jeepney', 'Jeepney', 'Caloocan', 'Monumento Circle', 14.6546, 120.9842),
  t('jeep-guadalupe', 'Guadalupe Jeepney Terminal', 'jeepney', 'Jeepney', 'Makati', 'Guadalupe, EDSA', 14.5664, 121.0452),
  t('jeep-taft', 'Taft-EDSA Jeepney Terminal', 'jeepney', 'Jeepney', 'Pasay', 'Taft Avenue corner EDSA', 14.5374, 120.9988),
  t('jeep-fairview', 'Fairview Jeepney Terminal', 'jeepney', 'Jeepney', 'Quezon City', 'Regalado, Fairview', 14.7348, 121.059),
  t('jeep-alabang', 'Alabang Jeepney Terminal', 'jeepney', 'Jeepney', 'Muntinlupa', 'South Station, Alabang', 14.4178, 121.0442),
  t('jeep-quiapo', 'Quiapo Jeepney Terminal', 'jeepney', 'Jeepney', 'Manila', 'Quezon Blvd, Quiapo', 14.5988, 120.9832),
  t('jeep-divisoria', 'Divisoria Jeepney Terminal', 'jeepney', 'Jeepney', 'Manila', 'Claro M. Recto, Divisoria', 14.6062, 120.9698),
  t('jeep-pasig', 'Pasig Palengke Jeepney', 'jeepney', 'Jeepney', 'Pasig', 'Kapasigan, Pasig', 14.5612, 121.0764),
  t('jeep-katipunan', 'Katipunan Jeepney Terminal', 'jeepney', 'Jeepney', 'Quezon City', 'Katipunan Avenue', 14.6368, 121.0742),
  t('jeep-shaw', 'Shaw-EDSA Jeepney Terminal', 'jeepney', 'Jeepney', 'Mandaluyong', 'Shaw Blvd, EDSA', 14.5812, 121.0534),

  // Grab waiting areas
  t('grab-mega', 'Grab Wait - SM Megamall', 'grab', 'Grab', 'Mandaluyong', 'Doña Julia Vargas, Ortigas', 14.5844, 121.0572),
  t('grab-moa', 'Grab Wait - SM Mall of Asia', 'grab', 'Grab', 'Pasay', 'Seaside Blvd, MOA', 14.5352, 120.982),
  t('grab-ayala', 'Grab Wait - Ayala Center', 'grab', 'Grab', 'Makati', 'Ayala Avenue, Makati', 14.5496, 121.0268),
  t('grab-bgc', 'Grab Wait - BGC High Street', 'grab', 'Grab', 'Taguig', 'High Street, BGC', 14.5518, 121.0512),
  t('grab-t3', 'Grab Wait - NAIA T3', 'grab', 'Grab', 'Pasay', 'NAIA Terminal 3 arrivals', 14.5206, 121.0128),
  t('grab-t1', 'Grab Wait - NAIA T1', 'grab', 'Grab', 'Pasay', 'NAIA Terminal 1 arrivals', 14.5086, 121.0196),
  t('grab-eastwood', 'Grab Wait - Eastwood', 'grab', 'Grab', 'Quezon City', 'Eastwood City', 14.6092, 121.0804),
  t('grab-ortigas', 'Grab Wait - Ortigas', 'grab', 'Grab', 'Pasig', 'Ortigas CBD', 14.5868, 121.0648),
  t('grab-trinoma', 'Grab Wait - Trinoma', 'grab', 'Grab', 'Quezon City', 'North Avenue, Trinoma', 14.6534, 121.0334),
  t('grab-alabang', 'Grab Wait - Alabang Town Center', 'grab', 'Grab', 'Muntinlupa', 'Alabang Town Center', 14.4232, 121.0294),

  // Airports
  t('air-naia1', 'NAIA Terminal 1', 'airport', 'NAIA', 'Pasay', 'Ninoy Aquino International Airport T1', 14.5084, 121.0198),
  t('air-naia2', 'NAIA Terminal 2', 'airport', 'NAIA', 'Pasay', 'NAIA Terminal 2 (Centennial)', 14.5142, 121.0164),
  t('air-naia3', 'NAIA Terminal 3', 'airport', 'NAIA', 'Pasay', 'NAIA Terminal 3', 14.5204, 121.0126),
  t('air-naia4', 'NAIA Terminal 4', 'airport', 'NAIA', 'Pasay', 'NAIA Terminal 4 (domestic)', 14.5108, 121.0122),
  t('air-clark', 'Clark International Airport', 'airport', 'CRK', 'Angeles', 'Clark Freeport, Pampanga', 15.186, 120.5594),

  // UV Express
  t('uv-fairview', 'UV Express Fairview', 'uv', 'UV Express', 'Quezon City', 'SM Fairview', 14.7334, 121.0598),
  t('uv-cubao', 'UV Express Cubao', 'uv', 'UV Express', 'Quezon City', 'Araneta City, Cubao', 14.6212, 121.0538),
  t('uv-alabang', 'UV Express Alabang', 'uv', 'UV Express', 'Muntinlupa', 'South Station, Alabang', 14.4174, 121.044),
  t('uv-pasig', 'UV Express Pasig', 'uv', 'UV Express', 'Pasig', 'Kapitolyo / Shaw', 14.5706, 121.0608),
  t('uv-mega', 'UV Express Megamall', 'uv', 'UV Express', 'Mandaluyong', 'SM Megamall', 14.585, 121.0568),

  // Ferry
  t('ferry-guadalupe', 'Pasig River Ferry - Guadalupe', 'ferry', 'Pasig River Ferry', 'Makati', 'Guadalupe ferry station', 14.5674, 121.0448),
  t('ferry-escolta', 'Pasig River Ferry - Escolta', 'ferry', 'Pasig River Ferry', 'Manila', 'Escolta', 14.5982, 120.9796),
  t('ferry-santaana', 'Pasig River Ferry - Santa Ana', 'ferry', 'Pasig River Ferry', 'Manila', 'Santa Ana', 14.5808, 121.0126),
  t('ferry-pup', 'Pasig River Ferry - PUP', 'ferry', 'Pasig River Ferry', 'Manila', 'PUP Santa Mesa', 14.5986, 121.0114),
];

export function getTerminal(id: string) {
  return TERMINALS.find((item) => item.id === id);
}

export function searchTerminals(query: string, type?: TerminalType | 'all') {
  const q = query.trim().toLowerCase();
  return TERMINALS.filter((item) => {
    const typeOk = !type || type === 'all' || item.type === type;
    if (!typeOk) return false;
    if (!q) return true;
    return [item.name, item.line, item.city, item.address, item.type].join(' ').toLowerCase().includes(q);
  });
}
