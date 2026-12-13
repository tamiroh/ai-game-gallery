import { fishingHarbor } from "./alba-boats";
import { catamarans } from "./catamaran";
import { portLife } from "./alba-court";
import { harborClock } from "./alba-clock";
import { albaTown } from "./alba-town";
import { atelier } from "./studio-rosa";
import { pearlLinks } from "./golf-park";
import { flyingClub } from "./flying-club";
import { poolside } from "./flamingo";
import { paragliding } from "./paraglider";
import { mountainLodge } from "./mountain-lodge";
import { templeCourt } from "./temple";
import { belfry } from "./belfry";
import { funicular } from "./funicular";
import { mizuFalls } from "./mizu";
import { mountainTown } from "./mountain-town";
import { cedarForest } from "./cedars";
import { buskers } from "./buskers";
import { riviera } from "./riviera";
import { flock } from "./flock";
import { pastureLand } from "./pasture";
import { coastalGroves } from "./coastal-groves";
import { cliffs } from "./cliffs";
import { switchbacks } from "./switchbacks";
import { seasideDiving } from "./dive-club";
import { coralReef } from "./reef-scene";
import { portside } from "./portside";
import { breakersBeach } from "./breakers";
import { goldenCoast } from "./golden";
import { sailingClub } from "./boatclub";
import { trackField } from "./trackfield";
import { tennisClub } from "./courts";
import { koi } from "./koi";
import { mapleWalk } from "./maple";
import { motorClub } from "./paddock";
import { grandstands } from "./grandstand";
import { speedster } from "./speedster";
import { speedway } from "./speedway";
import { esplanade } from "./esplanade";
import { riverside } from "./riverside";
import { tackle } from "./tackle";
import { fishMarket } from "./mariner";
import { skylinePark } from "./kites";
import { balloons } from "./balloons";
import { club } from "./nightclub";
import { recital } from "./concert";
import { symphonyHall } from "./opera";
import { rollingStock } from "./rolling-stock";
import { grandCentral } from "./terminal";
import { viaduct } from "./viaduct";
import { workshops } from "./foundry";
import { automaton } from "./musicbox";
import { glassGardens } from "./glasshouse";
import { college } from "./college";
import { jadeMarket } from "./jade";
import { castlePark } from "./castle";
import { crownCenter } from "./crown";
import { eastCity } from "./eastcity";
import { bridges } from "./bridges";
import { observatory } from "./observatory";
import { roadside } from "./roadside";
import { basketball } from "./basketball";
import { vermilion } from "./vermilion";
import { summerFestival } from "./festival";
import { teaValley } from "./tea";
import { cedarSprings } from "./springs";
import { highlandForest } from "./highlands";
import { Waterfowl } from "./waterfowl";
import { mirrorLake } from "./lake";
import { cycling } from "./cyclepark";
import { resort } from "./resort";
import { westCape } from "./cape";
import { fanPark } from "./fanpark";
import { stadium } from "./stadium";
import { port } from "./port";
import { coast } from "./coast";
import { oceanarium } from "./aquarium";
import { airport } from "./airport";
import { promenade } from "./promenade";
import { beach } from "./beach";
import { ridge } from "./ridge";
import { north } from "./north";
import { boroughs } from "./boroughs";
import { avenues } from "./avenues";
import type { createFleet } from "./water";
import { docks } from "./marinas";
import type { Scenery } from "./scenery";
import { streets } from "./streets";
import { buildings } from "./buildings";
import { harbor } from "./harbor";
import { squares } from "./squares";
import { Cableway } from "./cable";
import { Railway } from "./railway";
import { shelters } from "./sightseeing";

export type Progress = (label: string, amount: number) => Promise<void>;

export async function districts(s: Scenery, fleet: ReturnType<typeof createFleet>, progress: Progress) {
  await progress("Paving the waterfront", 5);
  streets(s);
  await progress("Connecting the avenues", 10);
  const avenuesInTown = await avenues(s, progress);
  await progress("Laying the mountain roads", 22);
  switchbacks(s);
  cliffs(s);
  bridges(s);
  vermilion(s);
  await progress("Opening the harbor", 25);
  const harborCranes = port(s);
  const reef = oceanarium(s);
  await progress("Raising the stands", 27);
  const ballgame = stadium(s);
  fanPark(s);
  const wharfShow = summerFestival(s);
  await progress("Lighting the old town", 29);
  north(s);
  const air = airport(s);
  const cable = new Cableway(s);
  ridge(s);
  beach(s);
  const windFarm = coast(s);
  promenade(s);
  shelters(s);
  await progress("Building the west side", 34);
  await boroughs(s, avenuesInTown, progress);
  await progress("Raising the skyline", 42);
  eastCity(s);
  await progress("Bringing in the trains", 46);
  viaduct(s);
  riverside(s);
  const stevedores = esplanade(s);
  const commuter = rollingStock(s);
  const terminal = grandCentral(s);
  await progress("Setting the city clocks", 49);
  const lounge = crownCenter(s);
  const skiff = castlePark(s);
  await progress("Unpacking the market", 51);
  const dragonDance = jadeMarket(s);
  const campus = college(s);
  symphonyHall(s);
  fishMarket(s);
  await progress("Opening the speedway", 53);
  const signals = speedway(s);
  const race = speedster(s);
  const crowd = grandstands(s);
  motorClub(s);
  await progress("Filling the parks", 55);
  mapleWalk(s);
  const carp = koi(s);
  const court = tennisClub(s);
  const athletics = trackField(s);
  await progress("Filling the marina", 57);
  sailingClub(s);
  const streetPiano = goldenCoast(s);
  breakersBeach(s);
  seasideDiving(s);
  await progress("Setting up the stage", 58);
  const portsideScene = portside(s);
  const line = tackle(s);
  const recitalScene = recital(s);
  const clubScene = club(s);
  const blueWater = coralReef(s);
  const balloonsScene = balloons(s);
  await progress("Planting the gardens", 60);
  const park = skylinePark(s);
  workshops(s);
  const orchestra = automaton(s);
  await progress("Opening the glasshouse", 62);
  const hothouse = glassGardens(s);
  const lightStation = westCape(s);
  resort(s);
  const cyclingScene = cycling(s);
  await progress("Climbing to the lakes", 64);
  const telescope = observatory(s);
  const orchard = teaValley(s);
  await progress("Filling the hot springs", 65);
  const bamboo = cedarSprings(s);
  const swan = mirrorLake(s);
  const ducks = new Waterfowl(s);
  await progress("Planting the highlands", 67);
  highlandForest(s);
  mountainTown(s);
  await progress("Waking the Riviera", 68);
  const mills = riviera(s);
  const putting = pearlLinks(s);
  await progress("Opening the farm gates", 69);
  pastureLand(s);
  const studio = atelier(s);
  const sheep = flock(s);
  await progress("Unfurling the sails", 70);
  albaTown(s);
  const albaClock = harborClock(s);
  const moorings = fishingHarbor(s);
  portLife(s);
  const sailboats = catamarans(s);
  await progress("Tuning the street band", 72);
  const buskersScene = buskers(s);
  mizuFalls(s);
  const funicularScene = funicular(s);
  await progress("Ringing the bells", 74);
  const belfryScene = belfry(s);
  templeCourt(s);
  mountainLodge(s);
  const poolsideScene = poolside(s);
  const soaring = paragliding(s);
  const flyingClubScene = flyingClub(s);
  await progress("Growing the cedar forest", 75);
  cedarForest(s);
  coastalGroves(s);
  const hoops = basketball(s);
  await progress("Opening the shops", 78);
  buildings(s);
  const updateHarbor = harbor(s, fleet);
  const marinas = docks(s);
  const spray = squares(s);
  const train = new Railway(s);
  await progress("Putting up street signs", 81);
  roadside(s);
  return {
    harborCranes,
    reef,
    ballgame,
    wharfShow,
    air,
    cable,
    windFarm,
    stevedores,
    commuter,
    terminal,
    lounge,
    skiff,
    dragonDance,
    campus,
    signals,
    race,
    crowd,
    carp,
    court,
    athletics,
    streetPiano,
    portside: portsideScene,
    line,
    recital: recitalScene,
    club: clubScene,
    blueWater,
    balloons: balloonsScene,
    park,
    orchestra,
    hothouse,
    lightStation,
    cycling: cyclingScene,
    telescope,
    orchard,
    bamboo,
    swan,
    ducks,
    mills,
    sailboats,
    moorings,
    albaClock,
    studio,
    sheep,
    putting,
    buskers: buskersScene,
    funicular: funicularScene,
    belfry: belfryScene,
    poolside: poolsideScene,
    soaring,
    flyingClub: flyingClubScene,
    hoops,
    updateHarbor,
    marinas,
    spray,
    train,
  };
}
