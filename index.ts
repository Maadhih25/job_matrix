import { bundlerModuleNameResolver } from "typescript";
import { climatologist } from "./climatologist";
import { fieldTechnicalSupportAssistant } from "./fieldTechnicalSupportAssistant";
import { financeOfficer } from "./financeOfficer";
import { generalAdministrationManagers } from "./generalAdministrationManagers";
import { generalAdministrationProfessionals } from "./generalAdministrationProfessionals";
import { humanCapitalProfessionals } from "./humanCapitalProfessionals";
import { landTransportDrivers } from "./landTransportDrivers";
import { meteorologicalManagers } from "./meteorologicalManagers";
import { meteorologist } from "./meteorologist";
import { meteorologicalEngineers } from "./meterologicalEngineers";
import { procurementProfessional } from "./procurementProfessional";
import { securityOfficer } from "./securityOfficer";
import { supportWorker } from "./supportWorker";

const matrixes = [
    climatologist,
    fieldTechnicalSupportAssistant,
    financeOfficer,
    generalAdministrationManagers,
    generalAdministrationProfessionals,
    humanCapitalProfessionals,
    landTransportDrivers,
    meteorologicalEngineers,
    meteorologicalManagers,
    meteorologist,
    procurementProfessional,
    securityOfficer,
    supportWorker
]

const outputFile = "jobMatrixes.json";
await Bun.write(outputFile,JSON.stringify(matrixes,null, 2));
console.log(`Saved ${matrixes.length} matrices to ${outputFile}`);