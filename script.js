/* ── MKScience Dictionary · script.js ─────────────────────────── */

'use strict';

/* ══════════════════════════════════════════════
   DATA
══════════════════════════════════════════════ */
const ENTRIES = [
  // MECHANICS
  { term: 'Acceleration', symbol: 'a', category: 'mechanics', definition: 'The rate of change of velocity with respect to time. A vector quantity measured in metres per second squared. Can be linear, angular, or centripetal depending on the context.', formula: 'a = Δv / Δt', unit: 'm/s²', related: ['Velocity', 'Newton\'s Second Law', 'Force'] },
  { term: 'Angular Momentum', symbol: 'L', category: 'mechanics', definition: 'A measure of the rotational motion of an object, equal to the product of its moment of inertia and angular velocity. Conserved in the absence of external torques.', formula: 'L = I × ω', unit: 'kg·m²/s', related: ['Torque', 'Moment of Inertia', 'Angular Velocity'] },
  { term: 'Centripetal Force', symbol: 'Fc', category: 'mechanics', definition: 'The net force acting on an object moving in a circular path, directed toward the centre of the circle. Not a separate force — it is provided by existing forces such as tension, gravity, or friction.', formula: 'Fc = mv²/r', unit: 'N', related: ['Circular Motion', 'Acceleration', 'Velocity'] },
  { term: 'Conservation of Energy', symbol: '—', category: 'mechanics', definition: 'A fundamental principle stating that energy cannot be created or destroyed, only transformed from one form to another. The total energy of an isolated system remains constant over time.', formula: 'E_total = KE + PE = const', unit: 'J', related: ['Kinetic Energy', 'Potential Energy', 'Work'] },
  { term: 'Force', symbol: 'F', category: 'mechanics', definition: 'A vector quantity representing any interaction that, when unopposed, changes the motion of an object. Forces can be contact or non-contact, and are described by Newton\'s three laws of motion.', formula: 'F = ma', unit: 'N (Newton)', related: ['Mass', 'Acceleration', 'Newton\'s Second Law'] },
  { term: 'Friction', symbol: 'f', category: 'mechanics', definition: 'A contact force that opposes the relative motion or tendency of motion between surfaces in contact. Classified as static (preventing motion) or kinetic (opposing existing motion).', formula: 'f = μN', unit: 'N', related: ['Normal Force', 'Coefficient of Friction', 'Force'] },
  { term: 'Gravitational Field Strength', symbol: 'g', category: 'mechanics', definition: 'The gravitational force per unit mass experienced at a point in space. On Earth\'s surface, g ≈ 9.81 m/s². Equivalent to the acceleration due to gravity in free-fall conditions.', formula: 'g = F/m = GM/r²', unit: 'N/kg or m/s²', related: ['Gravity', 'Weight', 'Acceleration'] },
  { term: 'Impulse', symbol: 'J', category: 'mechanics', definition: 'The product of a force and the time interval over which it acts. Impulse equals the change in momentum of an object. It is a vector quantity with the same direction as the force.', formula: 'J = FΔt = Δp', unit: 'N·s or kg·m/s', related: ['Momentum', 'Force', 'Collision'] },
  { term: 'Kinetic Energy', symbol: 'KE', category: 'mechanics', definition: 'The energy possessed by an object by virtue of its motion. It depends on both the mass and the square of the velocity. Transferred to other objects in collisions or interactions.', formula: 'KE = ½mv²', unit: 'J', related: ['Velocity', 'Mass', 'Work-Energy Theorem'] },
  { term: 'Mass', symbol: 'm', category: 'mechanics', definition: 'A scalar measure of the amount of matter in an object, and its resistance to acceleration (inertial mass). Distinct from weight, which is a gravitational force. Mass is invariant under uniform motion.', formula: '—', unit: 'kg', related: ['Inertia', 'Weight', 'Force'] },
  { term: 'Momentum', symbol: 'p', category: 'mechanics', definition: 'The product of an object\'s mass and velocity. A conserved vector quantity in a closed system with no net external force. Central to the analysis of collisions and explosions.', formula: 'p = mv', unit: 'kg·m/s', related: ['Mass', 'Velocity', 'Impulse', 'Conservation of Momentum'] },
  { term: 'Newton\'s Second Law', symbol: '—', category: 'mechanics', definition: 'States that the net force on an object equals the rate of change of its momentum, or equivalently (for constant mass), equals the product of its mass and acceleration.', formula: 'F_net = ma = Δp/Δt', unit: 'N', related: ['Force', 'Mass', 'Acceleration', 'Momentum'] },
  { term: 'Potential Energy', symbol: 'PE', category: 'mechanics', definition: 'Energy stored in an object due to its position, configuration, or state. Gravitational PE increases with height; elastic PE is stored in stretched or compressed objects.', formula: 'PE = mgh (gravitational)', unit: 'J', related: ['Kinetic Energy', 'Conservation of Energy', 'Height'] },
  { term: 'Power', symbol: 'P', category: 'mechanics', definition: 'The rate at which work is done or energy is transferred. A scalar quantity. In mechanics, also expressed as the dot product of force and velocity.', formula: 'P = W/t = Fv', unit: 'W (Watt)', related: ['Work', 'Force', 'Velocity', 'Energy'] },
  { term: 'Torque', symbol: 'τ', category: 'mechanics', definition: 'A measure of the rotational effect of a force. Equal to the cross product of the position vector and the force vector. Causes angular acceleration in rotating systems.', formula: 'τ = r × F = Iα', unit: 'N·m', related: ['Force', 'Angular Momentum', 'Moment of Inertia'] },
  { term: 'Velocity', symbol: 'v', category: 'mechanics', definition: 'A vector quantity describing the rate of change of position with respect to time. Distinct from speed, which is its scalar equivalent. Has both magnitude and direction.', formula: 'v = Δx / Δt', unit: 'm/s', related: ['Speed', 'Acceleration', 'Displacement'] },
  { term: 'Work', symbol: 'W', category: 'mechanics', definition: 'The energy transferred to or from an object via a force acting through a displacement. Positive work increases the object\'s kinetic energy; negative work decreases it.', formula: 'W = F·d·cos(θ)', unit: 'J (Joule)', related: ['Force', 'Displacement', 'Energy', 'Power'] },

  // THERMODYNAMICS
  { term: 'Absolute Zero', symbol: '0 K', category: 'thermodynamics', definition: 'The lowest possible temperature, at which all classical thermal motion ceases. Equal to −273.15 °C or 0 K. The third law of thermodynamics states this temperature is unattainable in a finite number of steps.', formula: 'T = 0 K = −273.15 °C', unit: 'K', related: ['Temperature', 'Entropy', 'Kelvin Scale'] },
  { term: 'Boltzmann Constant', symbol: 'k_B', category: 'thermodynamics', definition: 'A fundamental physical constant relating the average kinetic energy of particles in a gas to temperature. It bridges the macroscopic and microscopic descriptions of thermodynamics.', formula: 'k_B = 1.380649 × 10⁻²³ J/K', unit: 'J/K', related: ['Temperature', 'Entropy', 'Ideal Gas Law'] },
  { term: 'Carnot Efficiency', symbol: 'η', category: 'thermodynamics', definition: 'The maximum theoretical efficiency of a heat engine operating between two temperatures. It depends only on the temperatures of the hot and cold reservoirs, not on the working substance.', formula: 'η = 1 − T_cold / T_hot', unit: '(dimensionless)', related: ['Heat Engine', 'Entropy', 'Second Law'] },
  { term: 'Conduction', symbol: '—', category: 'thermodynamics', definition: 'The transfer of thermal energy through a material without movement of the material itself. Heat flows from higher to lower temperature regions via direct molecular interaction. Described by Fourier\'s Law.', formula: 'Q/t = kA(ΔT/Δx)', unit: 'W', related: ['Thermal Conductivity', 'Convection', 'Radiation'] },
  { term: 'Entropy', symbol: 'S', category: 'thermodynamics', definition: 'A thermodynamic quantity representing the degree of disorder or randomness in a system. The second law of thermodynamics states that in an isolated system, entropy never decreases. It is a state function.', formula: 'ΔS = Q_rev / T', unit: 'J/K', related: ['Second Law', 'Heat', 'Gibbs Free Energy', 'Disorder'] },
  { term: 'First Law of Thermodynamics', symbol: '—', category: 'thermodynamics', definition: 'States that energy is conserved: the change in internal energy of a system equals the heat added to the system minus the work done by the system. A restatement of energy conservation.', formula: 'ΔU = Q − W', unit: 'J', related: ['Internal Energy', 'Heat', 'Work', 'Entropy'] },
  { term: 'Heat Capacity', symbol: 'C', category: 'thermodynamics', definition: 'The amount of heat required to raise the temperature of an object by one kelvin. Specific heat capacity is per unit mass. Molar heat capacity is per mole of substance.', formula: 'Q = mcΔT', unit: 'J/K', related: ['Specific Heat', 'Temperature', 'Thermal Energy'] },
  { term: 'Ideal Gas Law', symbol: '—', category: 'thermodynamics', definition: 'Relates the pressure, volume, temperature, and amount of an ideal gas in a single equation. Assumes gas molecules have negligible volume and no intermolecular forces.', formula: 'PV = nRT', unit: 'Pa·m³ = J', related: ['Pressure', 'Volume', 'Temperature', 'Boltzmann Constant'] },
  { term: 'Internal Energy', symbol: 'U', category: 'thermodynamics', definition: 'The total microscopic energy of a system, including the kinetic energy of its molecules and the potential energy of their interactions. It is a state function, dependent only on the system\'s state.', formula: 'U = Σ(KE + PE)_molecular', unit: 'J', related: ['First Law', 'Heat', 'Work', 'Temperature'] },
  { term: 'Latent Heat', symbol: 'L', category: 'thermodynamics', definition: 'The energy absorbed or released by a substance during a phase change at constant temperature and pressure. No temperature change occurs during the process. Divided into latent heat of fusion and vaporization.', formula: 'Q = mL', unit: 'J/kg', related: ['Phase Change', 'Heat', 'Specific Heat'] },
  { term: 'Radiation (Thermal)', symbol: '—', category: 'thermodynamics', definition: 'The transfer of energy through electromagnetic waves, without the need for a medium. All bodies above absolute zero emit thermal radiation. Governed by the Stefan-Boltzmann law.', formula: 'P = εσAT⁴', unit: 'W', related: ['Stefan-Boltzmann Law', 'Emissivity', 'Conduction'] },
  { term: 'Second Law of Thermodynamics', symbol: '—', category: 'thermodynamics', definition: 'States that the total entropy of an isolated system can only increase over time. Establishes the direction of natural processes and the impossibility of a perfect heat engine. The universe tends toward maximum entropy.', formula: 'ΔS_universe ≥ 0', unit: 'J/K', related: ['Entropy', 'Carnot Efficiency', 'Heat Engine'] },
  { term: 'Temperature', symbol: 'T', category: 'thermodynamics', definition: 'A scalar measure of the average kinetic energy of particles in a substance. Determines the direction of heat flow between objects. Measured in Kelvin (absolute scale), Celsius, or Fahrenheit.', formula: 'T(K) = T(°C) + 273.15', unit: 'K', related: ['Heat', 'Boltzmann Constant', 'Absolute Zero'] },

  // ELECTROMAGNETISM
  { term: 'Ampere\'s Law', symbol: '—', category: 'electromagnetism', definition: 'Relates the integrated magnetic field around a closed loop to the electric current passing through the loop. A cornerstone of classical electromagnetism, generalized by Maxwell to include displacement current.', formula: '∮ B·dl = μ₀I_enc', unit: 'T·m', related: ['Magnetic Field', 'Electric Current', 'Maxwell\'s Equations'] },
  { term: 'Capacitance', symbol: 'C', category: 'electromagnetism', definition: 'The ability of a component to store electric charge per unit potential difference. Determined by the geometry of the capacitor and the dielectric material between its plates.', formula: 'C = Q / V', unit: 'F (Farad)', related: ['Charge', 'Voltage', 'Permittivity', 'Electric Field'] },
  { term: 'Coulomb\'s Law', symbol: '—', category: 'electromagnetism', definition: 'Describes the electrostatic force between two point charges. The force is proportional to the product of the charges and inversely proportional to the square of the distance between them.', formula: 'F = kq₁q₂/r²', unit: 'N', related: ['Electric Field', 'Electric Charge', 'Permittivity'] },
  { term: 'Electric Current', symbol: 'I', category: 'electromagnetism', definition: 'The rate of flow of electric charge through a conductor. Conventional current flows from positive to negative potential. Direct current (DC) flows steadily; alternating current (AC) changes direction periodically.', formula: 'I = Q / t = V / R', unit: 'A (Ampere)', related: ['Charge', 'Voltage', 'Resistance', 'Ohm\'s Law'] },
  { term: 'Electric Field', symbol: 'E', category: 'electromagnetism', definition: 'A vector field representing the force per unit positive charge at a point in space. Created by electric charges and time-varying magnetic fields. Field lines point from positive to negative charges.', formula: 'E = F / q = V / d', unit: 'V/m or N/C', related: ['Coulomb\'s Law', 'Electric Potential', 'Gauss\'s Law'] },
  { term: 'Electromagnetic Induction', symbol: '—', category: 'electromagnetism', definition: 'The production of an electromotive force (EMF) across a conductor due to a changing magnetic flux. The basis of generators, transformers, and inductors. Described by Faraday\'s Law.', formula: 'ε = −dΦ_B/dt', unit: 'V', related: ['Faraday\'s Law', 'Magnetic Flux', 'Lenz\'s Law'] },
  { term: 'Faraday\'s Law', symbol: '—', category: 'electromagnetism', definition: 'States that the induced EMF in a closed circuit equals the negative rate of change of magnetic flux through the circuit. The negative sign reflects Lenz\'s law — the induced EMF opposes the change.', formula: 'ε = −N dΦ/dt', unit: 'V', related: ['Electromagnetic Induction', 'Magnetic Flux', 'Lenz\'s Law'] },
  { term: 'Inductance', symbol: 'L', category: 'electromagnetism', definition: 'A property of an electrical conductor by which a change in current induces an EMF that opposes that change. Self-inductance opposes changes in the conductor\'s own current.', formula: 'V_L = L dI/dt', unit: 'H (Henry)', related: ['Electromagnetic Induction', 'Magnetic Flux', 'Impedance'] },
  { term: 'Magnetic Field', symbol: 'B', category: 'electromagnetism', definition: 'A vector field exerting force on moving electric charges and magnetic dipoles. Created by electric currents and changing electric fields. Measured in Tesla, with field lines forming closed loops.', formula: 'F = qv × B', unit: 'T (Tesla)', related: ['Ampere\'s Law', 'Lorentz Force', 'Magnetic Flux'] },
  { term: 'Maxwell\'s Equations', symbol: '—', category: 'electromagnetism', definition: 'A set of four partial differential equations that describe how electric and magnetic fields are generated and altered by each other and by charges and currents. The foundation of classical electrodynamics.', formula: '∇·E=ρ/ε₀, ∇·B=0, ∇×E=−∂B/∂t, ∇×B=μ₀J+μ₀ε₀∂E/∂t', unit: '—', related: ['Electric Field', 'Magnetic Field', 'Electromagnetic Induction'] },
  { term: 'Ohm\'s Law', symbol: '—', category: 'electromagnetism', definition: 'States that the current through a conductor between two points is directly proportional to the voltage across the two points and inversely proportional to the resistance, for ohmic materials at constant temperature.', formula: 'V = IR', unit: '—', related: ['Voltage', 'Current', 'Resistance'] },
  { term: 'Resistance', symbol: 'R', category: 'electromagnetism', definition: 'A measure of opposition to the flow of electric current in a circuit. Depends on material, length, and cross-sectional area. Causes power dissipation as heat in accordance with Joule\'s law.', formula: 'R = V/I = ρL/A', unit: 'Ω (Ohm)', related: ['Ohm\'s Law', 'Resistivity', 'Voltage', 'Power'] },
  { term: 'Voltage', symbol: 'V', category: 'electromagnetism', definition: 'The electric potential difference between two points in a circuit or field. Represents the work done per unit charge moving between those points. Also called electromotive force (EMF) in the context of power sources.', formula: 'V = W / Q = IR', unit: 'V (Volt)', related: ['Electric Field', 'Current', 'Resistance', 'Capacitance'] },

  // QUANTUM
  { term: 'De Broglie Wavelength', symbol: 'λ', category: 'quantum', definition: 'The wavelength associated with a matter particle moving with a given momentum. Predicts that all matter exhibits wave-like behavior, confirmed experimentally through electron diffraction.', formula: 'λ = h / p = h / mv', unit: 'm', related: ['Wave-Particle Duality', 'Planck Constant', 'Momentum'] },
  { term: 'Heisenberg Uncertainty Principle', symbol: '—', category: 'quantum', definition: 'States that the position and momentum of a particle cannot both be known simultaneously with arbitrary precision. The more precisely one is measured, the less precisely the other can be known. A fundamental feature of quantum systems, not a measurement limitation.', formula: 'Δx · Δp ≥ ℏ/2', unit: 'J·s', related: ['Wave Function', 'Quantum Mechanics', 'Planck Constant'] },
  { term: 'Photoelectric Effect', symbol: '—', category: 'quantum', definition: 'The emission of electrons from a material when light of sufficient frequency shines on it. Explained by Einstein using quanta (photons), establishing that light has particle-like properties. The basis of solar cells and photodetectors.', formula: 'KE_max = hf − φ', unit: 'J', related: ['Photon', 'Planck Constant', 'Work Function'] },
  { term: 'Photon', symbol: 'γ', category: 'quantum', definition: 'The quantum of electromagnetic radiation — a massless particle traveling at the speed of light. Carries energy and momentum despite having no rest mass. The mediator of the electromagnetic force.', formula: 'E = hf = hc/λ', unit: 'J', related: ['Electromagnetic Radiation', 'Planck Constant', 'Wave-Particle Duality'] },
  { term: 'Planck Constant', symbol: 'h', category: 'quantum', definition: 'A fundamental physical constant of quantum mechanics relating the energy of a photon to its frequency. It sets the scale of quantum effects and appears throughout quantum physics and statistical mechanics.', formula: 'h = 6.626 × 10⁻³⁴ J·s', unit: 'J·s', related: ['Photon', 'De Broglie Wavelength', 'Heisenberg Uncertainty'] },
  { term: 'Quantum Number', symbol: 'n, l, m, s', category: 'quantum', definition: 'A set of integers or half-integers that fully describe the quantum state of a particle. For electrons in an atom: principal (n), angular momentum (l), magnetic (m), and spin (s) quantum numbers determine energy levels and orbital shapes.', formula: 'n = 1,2,3… | l = 0 to n−1', unit: '(dimensionless)', related: ['Electron Orbital', 'Pauli Exclusion Principle', 'Atomic Structure'] },
  { term: 'Quantum Tunnelling', symbol: '—', category: 'quantum', definition: 'A quantum mechanical phenomenon where a particle passes through a potential energy barrier it classically could not surmount. Responsible for nuclear fusion in stars, radioactive alpha decay, and the operation of tunnel diodes.', formula: 'T ∝ e^(−2κL)', unit: '(probability)', related: ['Wave Function', 'Potential Barrier', 'Alpha Decay'] },
  { term: 'Schrödinger Equation', symbol: 'ψ', category: 'quantum', definition: 'The fundamental equation governing the time evolution of quantum systems. Its solutions (wave functions) describe the probability amplitudes of a particle\'s position, momentum, and other observables.', formula: 'iℏ ∂ψ/∂t = Ĥψ', unit: '—', related: ['Wave Function', 'Hamiltonian', 'Quantum Mechanics'] },
  { term: 'Wave-Particle Duality', symbol: '—', category: 'quantum', definition: 'The concept that every quantum entity exhibits both wave-like and particle-like properties, depending on the experimental context. Light and matter behave as waves in interference experiments and as particles in detection events.', formula: 'λ = h/p | E = hf', unit: '—', related: ['De Broglie Wavelength', 'Photon', 'Heisenberg Uncertainty'] },
  { term: 'Wave Function', symbol: 'ψ', category: 'quantum', definition: 'A complex mathematical function describing the quantum state of a particle or system. Its squared modulus |ψ|² gives the probability density of finding a particle at a given position and time.', formula: '|ψ|² = P(x,t)', unit: '—', related: ['Schrödinger Equation', 'Quantum Superposition', 'Measurement Problem'] },

  // WAVES
  { term: 'Amplitude', symbol: 'A', category: 'waves', definition: 'The maximum displacement of a wave from its equilibrium (rest) position. Determines the energy carried by a wave — energy is proportional to the square of amplitude. Measured in metres for mechanical waves.', formula: 'E ∝ A²', unit: 'm', related: ['Frequency', 'Wavelength', 'Intensity'] },
  { term: 'Diffraction', symbol: '—', category: 'waves', definition: 'The bending of waves around obstacles or through openings. Most significant when the wavelength is comparable to the size of the obstacle or aperture. Demonstrates the wave nature of light, sound, and matter.', formula: 'sinθ = mλ/d (single slit)', unit: '—', related: ['Wavelength', 'Interference', 'Wave'] },
  { term: 'Doppler Effect', symbol: '—', category: 'waves', definition: 'The change in observed frequency of a wave due to relative motion between the source and the observer. The frequency increases as source and observer approach and decreases as they recede. Applied in radar, sonar, and astronomy.', formula: 'f\' = f(v ± v_obs)/(v ∓ v_src)', unit: 'Hz', related: ['Frequency', 'Wave Speed', 'Sound'] },
  { term: 'Frequency', symbol: 'f', category: 'waves', definition: 'The number of complete oscillations or cycles per unit time. The inverse of the period. Measured in Hertz (Hz). Determines pitch in sound and colour in light.', formula: 'f = 1/T = v/λ', unit: 'Hz (Hertz)', related: ['Period', 'Wavelength', 'Wave Speed'] },
  { term: 'Interference', symbol: '—', category: 'waves', definition: 'The superposition of two or more waves resulting in a new wave pattern. Constructive interference occurs when waves are in phase; destructive interference when they are out of phase. The basis of the double-slit experiment.', formula: 'y = y₁ + y₂ (superposition)', unit: '—', related: ['Superposition', 'Diffraction', 'Wave', 'Amplitude'] },
  { term: 'Resonance', symbol: '—', category: 'waves', definition: 'The tendency of a system to oscillate with greater amplitude at specific natural frequencies. When a driving frequency matches a natural frequency, energy transfer is maximized. Explains musical harmonics, atomic absorption, and bridge oscillations.', formula: 'f_res = 1/(2π√(LC)) or √(k/m)/(2π)', unit: 'Hz', related: ['Frequency', 'Amplitude', 'Standing Waves'] },
  { term: 'Sound Speed', symbol: 'v_s', category: 'waves', definition: 'The speed at which sound waves propagate through a medium. Depends on the elasticity and density of the medium. In dry air at 20°C, v_s ≈ 343 m/s. Faster in solids than liquids or gases.', formula: 'v_s = √(B/ρ)', unit: 'm/s', related: ['Frequency', 'Wavelength', 'Doppler Effect'] },
  { term: 'Speed of Light', symbol: 'c', category: 'waves', definition: 'The speed at which electromagnetic waves propagate in a vacuum. One of the most fundamental constants in physics. According to special relativity, nothing with mass can reach or exceed this speed.', formula: 'c = 2.998 × 10⁸ m/s', unit: 'm/s', related: ['Electromagnetic Spectrum', 'Photon', 'Relativity'] },
  { term: 'Superposition Principle', symbol: '—', category: 'waves', definition: 'When two or more waves overlap in space, the resultant displacement at any point is the algebraic sum of the individual wave displacements. The principle underlies interference and standing wave formation.', formula: 'y_total = y₁ + y₂ + …', unit: 'm', related: ['Interference', 'Standing Waves', 'Amplitude'] },
  { term: 'Wavelength', symbol: 'λ', category: 'waves', definition: 'The distance between successive points of equal phase in a wave (e.g., crest to crest or trough to trough). Inversely related to frequency for a wave of constant speed. Determines the type of electromagnetic radiation.', formula: 'λ = v / f', unit: 'm', related: ['Frequency', 'Wave Speed', 'Electromagnetic Spectrum'] },

  // CHEMISTRY / PHYSICAL CHEMISTRY
  { term: 'Activation Energy', symbol: 'E_a', category: 'chemistry', definition: 'The minimum energy required for a chemical reaction to proceed. The energy barrier that reactants must overcome to form products. Lowered by catalysts without changing the overall energy of the reaction.', formula: 'k = A·e^(−E_a/RT) (Arrhenius)', unit: 'J/mol', related: ['Reaction Rate', 'Catalyst', 'Gibbs Free Energy'] },
  { term: 'Atomic Number', symbol: 'Z', category: 'chemistry', definition: 'The number of protons in the nucleus of an atom. Defines the identity of a chemical element and determines its position in the periodic table. Neutral atoms have an equal number of electrons.', formula: 'Z = number of protons', unit: '(dimensionless)', related: ['Mass Number', 'Isotope', 'Periodic Table'] },
  { term: 'Avogadro\'s Number', symbol: 'N_A', category: 'chemistry', definition: 'The number of constituent particles in one mole of a substance. A fundamental constant bridging atomic and macroscopic scales. Equal to approximately 6.022 × 10²³ mol⁻¹.', formula: 'N_A = 6.022 × 10²³ mol⁻¹', unit: 'mol⁻¹', related: ['Mole', 'Molar Mass', 'Ideal Gas Law'] },
  { term: 'Bond Enthalpy', symbol: 'ΔH', category: 'chemistry', definition: 'The average energy required to break a specific type of chemical bond in the gaseous phase. Used to estimate enthalpies of reaction. Bond breaking is endothermic; bond formation is exothermic.', formula: 'ΔH_rxn = Σ(bonds broken) − Σ(bonds formed)', unit: 'kJ/mol', related: ['Enthalpy', 'Chemical Bond', 'Activation Energy'] },
  { term: 'Electronegativity', symbol: 'χ', category: 'chemistry', definition: 'A measure of the tendency of an atom in a chemical bond to attract shared electrons toward itself. Increases across a period and decreases down a group in the periodic table. Used to predict bond polarity.', formula: 'χ (Pauling scale)', unit: '(dimensionless)', related: ['Chemical Bond', 'Polarity', 'Ionic Bond'] },
  { term: 'Enthalpy', symbol: 'H', category: 'chemistry', definition: 'A thermodynamic property representing the total heat content of a system at constant pressure. The change in enthalpy (ΔH) during a reaction indicates whether heat is released (exothermic, ΔH<0) or absorbed (endothermic, ΔH>0).', formula: 'H = U + PV', unit: 'J or kJ/mol', related: ['Internal Energy', 'Entropy', 'Gibbs Free Energy'] },
  { term: 'Gibbs Free Energy', symbol: 'G', category: 'chemistry', definition: 'A thermodynamic potential that determines the spontaneity of a chemical process at constant temperature and pressure. A negative ΔG indicates a spontaneous reaction; positive ΔG indicates non-spontaneous.', formula: 'G = H − TS | ΔG = ΔH − TΔS', unit: 'J or kJ/mol', related: ['Enthalpy', 'Entropy', 'Equilibrium Constant'] },
  { term: 'Half-Life', symbol: 't½', category: 'chemistry', definition: 'The time required for half of a radioactive substance (or reactant in a first-order reaction) to decay or be consumed. A constant for any given isotope or reaction, independent of initial amount.', formula: 't½ = ln2 / λ = 0.693 / λ', unit: 's, min, years', related: ['Radioactive Decay', 'Rate Constant', 'First-Order Reaction'] },
  { term: 'Le Chatelier\'s Principle', symbol: '—', category: 'chemistry', definition: 'States that when a system at equilibrium is disturbed by a change in concentration, temperature, or pressure, it responds by shifting in the direction that partially counteracts the disturbance, re-establishing equilibrium.', formula: '—', unit: '—', related: ['Chemical Equilibrium', 'Equilibrium Constant', 'Enthalpy'] },
  { term: 'Molar Mass', symbol: 'M', category: 'chemistry', definition: 'The mass of one mole of a substance. For an element, it numerically equals the relative atomic mass in grams per mole. Used to convert between mass and the number of moles.', formula: 'n = m / M', unit: 'g/mol', related: ['Mole', 'Avogadro\'s Number', 'Stoichiometry'] },
  { term: 'Mole', symbol: 'mol', category: 'chemistry', definition: 'The SI unit of amount of substance. Defined as exactly 6.02214076 × 10²³ elementary entities (atoms, molecules, ions, or electrons). Bridges atomic-scale quantities and laboratory-scale measurements.', formula: 'n = N / N_A', unit: 'mol', related: ['Avogadro\'s Number', 'Molar Mass', 'Ideal Gas Law'] },
  { term: 'Nuclear Binding Energy', symbol: 'E_B', category: 'chemistry', definition: 'The energy required to disassemble the nucleus of an atom into its constituent protons and neutrons. Related to the mass defect by Einstein\'s equation. Peaks at iron-56, explaining stellar nucleosynthesis.', formula: 'E_B = Δm · c²', unit: 'MeV or J', related: ['Mass Defect', 'Fission', 'Fusion', 'E = mc²'] },
  { term: 'pH', symbol: 'pH', category: 'chemistry', definition: 'A logarithmic scale measuring the acidity or alkalinity of an aqueous solution. Defined as the negative base-10 logarithm of hydrogen ion concentration. Values below 7 are acidic, above 7 are basic, and 7 is neutral at 25°C.', formula: 'pH = −log₁₀[H⁺]', unit: '(dimensionless)', related: ['Acid-Base', 'pOH', 'Buffer Solution'] },
];

/* ══════════════════════════════════════════════
   STATE
══════════════════════════════════════════════ */
let activeFilter = 'all';
let searchQuery  = '';
let activeModal  = null;

/* ══════════════════════════════════════════════
   BACKGROUND CANVAS — floating particles
══════════════════════════════════════════════ */
(function initCanvas() {
  const canvas = document.getElementById('bg-canvas');
  const ctx    = canvas.getContext('2d');
  let particles = [];
  const COUNT   = 55;

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function mkParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      alpha: Math.random() * 0.35 + 0.05,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: COUNT }, mkParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(79,142,247,${p.alpha})`;
      ctx.fill();

      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
    });
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
})();

/* ══════════════════════════════════════════════
   CATEGORY CONFIG
══════════════════════════════════════════════ */
const CAT_CONFIG = {
  mechanics:        { label: 'Mechanics',        color: '#4f8ef7', bg: 'rgba(79,142,247,0.1)',  border: 'rgba(79,142,247,0.25)' },
  thermodynamics:   { label: 'Thermodynamics',   color: '#f87171', bg: 'rgba(248,113,113,0.1)', border: 'rgba(248,113,113,0.25)' },
  electromagnetism: { label: 'Electromagnetism', color: '#fbbf24', bg: 'rgba(251,191,36,0.1)',  border: 'rgba(251,191,36,0.25)' },
  quantum:          { label: 'Quantum',           color: '#a78bfa', bg: 'rgba(167,139,250,0.1)', border: 'rgba(167,139,250,0.25)' },
  waves:            { label: 'Waves',             color: '#2dd4bf', bg: 'rgba(45,212,191,0.1)',  border: 'rgba(45,212,191,0.25)' },
  chemistry:        { label: 'Chemistry',         color: '#34d399', bg: 'rgba(52,211,153,0.1)',  border: 'rgba(52,211,153,0.25)' },
};

/* ══════════════════════════════════════════════
   HELPERS
══════════════════════════════════════════════ */
function escRe(str) { return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

function highlight(text, query) {
  if (!query) return text;
  const re = new RegExp(`(${escRe(query)})`, 'gi');
  return text.replace(re, '<span class="highlight">$1</span>');
}

function sortedEntries() {
  return [...ENTRIES].sort((a, b) => a.term.localeCompare(b.term));
}

function filteredEntries() {
  let list = sortedEntries();
  if (activeFilter !== 'all') list = list.filter(e => e.category === activeFilter);
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(e =>
      e.term.toLowerCase().includes(q) ||
      e.definition.toLowerCase().includes(q) ||
      (e.symbol && e.symbol.toLowerCase().includes(q)) ||
      (e.formula && e.formula.toLowerCase().includes(q))
    );
  }
  return list;
}

/* ══════════════════════════════════════════════
   ALPHA BAR
══════════════════════════════════════════════ */
function buildAlphaBar() {
  const bar = document.getElementById('alpha-bar');
  bar.innerHTML = '';
  const presentLetters = new Set(sortedEntries().map(e => e.term[0].toUpperCase()));

  for (let i = 65; i <= 90; i++) {
    const ch = String.fromCharCode(i);
    const btn = document.createElement('button');
    btn.className = 'alpha-btn ' + (presentLetters.has(ch) ? 'has-entries' : 'no-entries');
    btn.textContent = ch;
    btn.setAttribute('aria-label', `Jump to ${ch}`);
    if (presentLetters.has(ch)) {
      btn.addEventListener('click', () => {
        const section = document.getElementById(`letter-${ch}`);
        if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
    bar.appendChild(btn);
  }
}

/* ══════════════════════════════════════════════
   RENDER ENTRIES
══════════════════════════════════════════════ */
function renderEntries() {
  const container = document.getElementById('entries-container');
  const emptyState = document.getElementById('empty-state');
  const countEl   = document.getElementById('visible-count');

  const list = filteredEntries();
  countEl.textContent = list.length;

  if (list.length === 0) {
    container.innerHTML = '';
    emptyState.style.display = 'block';
    return;
  }
  emptyState.style.display = 'none';

  // Group by first letter
  const groups = {};
  list.forEach(e => {
    const ch = e.term[0].toUpperCase();
    if (!groups[ch]) groups[ch] = [];
    groups[ch].push(e);
  });

  container.innerHTML = '';
  Object.keys(groups).sort().forEach(letter => {
    const section = document.createElement('div');
    section.className = 'letter-group';
    section.id = `letter-${letter}`;

    const heading = document.createElement('div');
    heading.className = 'letter-heading';
    heading.textContent = letter;
    section.appendChild(heading);

    const grid = document.createElement('div');
    grid.className = 'entries-grid';

    groups[letter].forEach(entry => {
      const card = document.createElement('div');
      card.className = 'entry-card';
      card.setAttribute('data-cat', entry.category);
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `View definition of ${entry.term}`);

      const cfg = CAT_CONFIG[entry.category] || {};
      const defPreview = highlight(entry.definition, searchQuery);
      const termHL     = highlight(entry.term, searchQuery);

      card.innerHTML = `
        <div class="entry-header">
          <span class="entry-term">${termHL}</span>
          ${entry.symbol && entry.symbol !== '—' ? `<span class="entry-symbol">${entry.symbol}</span>` : ''}
        </div>
        <p class="entry-def">${defPreview}</p>
        <div class="entry-footer">
          <span class="entry-cat-label cat-label-${entry.category}">${cfg.label || entry.category}</span>
          <span class="entry-more">view →</span>
        </div>
      `;

      card.addEventListener('click', () => openModal(entry));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(entry); } });
      grid.appendChild(card);
    });

    section.appendChild(grid);
    container.appendChild(section);
  });
}

/* ══════════════════════════════════════════════
   MODAL
══════════════════════════════════════════════ */
function openModal(entry) {
  activeModal = entry;
  const cfg = CAT_CONFIG[entry.category] || {};

  const badge = document.getElementById('modal-category');
  badge.textContent = cfg.label || entry.category;
  badge.style.background  = cfg.bg     || 'rgba(255,255,255,0.08)';
  badge.style.color        = cfg.color  || '#fff';
  badge.style.border       = `1px solid ${cfg.border || 'rgba(255,255,255,0.15)'}`;

  document.getElementById('modal-term-title').textContent = entry.term;

  const symEl = document.getElementById('modal-symbol');
  symEl.textContent = (entry.symbol && entry.symbol !== '—') ? entry.symbol : '';

  document.getElementById('modal-definition').textContent = entry.definition;

  const formulaBlock = document.getElementById('modal-formula-block');
  if (entry.formula && entry.formula !== '—') {
    document.getElementById('modal-formula').textContent = entry.formula;
    formulaBlock.style.display = 'block';
  } else {
    formulaBlock.style.display = 'none';
  }

  const unitBlock = document.getElementById('modal-unit-block');
  if (entry.unit) {
    document.getElementById('modal-unit').textContent = entry.unit;
    unitBlock.style.display = 'flex';
  } else {
    unitBlock.style.display = 'none';
  }

  const relatedWrap = document.getElementById('modal-related-wrap');
  const relatedEl   = document.getElementById('modal-related');
  if (entry.related && entry.related.length > 0) {
    relatedEl.innerHTML = '';
    entry.related.forEach(r => {
      const chip = document.createElement('button');
      chip.className = 'related-chip';
      chip.textContent = r;
      chip.addEventListener('click', () => {
        const found = ENTRIES.find(e => e.term.toLowerCase() === r.toLowerCase());
        if (found) openModal(found);
      });
      relatedEl.appendChild(chip);
    });
    relatedWrap.style.display = 'block';
  } else {
    relatedWrap.style.display = 'none';
  }

  const overlay = document.getElementById('modal-overlay');
  overlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  document.getElementById('modal-close').focus();
}

function closeModal() {
  document.getElementById('modal-overlay').style.display = 'none';
  document.body.style.overflow = '';
  activeModal = null;
}

/* ══════════════════════════════════════════════
   SEARCH
══════════════════════════════════════════════ */
function initSearch() {
  const input    = document.getElementById('search-input');
  const clearBtn = document.getElementById('search-clear');
  const clearSearch = document.getElementById('clear-search-btn');

  input.addEventListener('input', () => {
    searchQuery = input.value.trim();
    clearBtn.style.display = searchQuery ? 'flex' : 'none';
    renderEntries();
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    searchQuery = '';
    clearBtn.style.display = 'none';
    input.focus();
    renderEntries();
  });

  if (clearSearch) {
    clearSearch.addEventListener('click', () => {
      input.value = '';
      searchQuery = '';
      clearBtn.style.display = 'none';
      renderEntries();
    });
  }

  document.querySelectorAll('.hint-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      input.value = chip.dataset.term;
      searchQuery = chip.dataset.term;
      clearBtn.style.display = 'flex';
      renderEntries();
      input.focus();
    });
  });
}

/* ══════════════════════════════════════════════
   FILTER NAV
══════════════════════════════════════════════ */
function initNav() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeFilter = btn.dataset.filter;
      renderEntries();
    });
  });
}

/* ══════════════════════════════════════════════
   MODAL EVENTS
══════════════════════════════════════════════ */
function initModal() {
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && activeModal) closeModal();
  });
}

/* ══════════════════════════════════════════════
   BOOT
══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  buildAlphaBar();
  initSearch();
  initNav();
  initModal();
  renderEntries();
});
