T = io.read("*all")
T = "brrgoooogrovgvrovoobovrrorogbbvbovrvvoobgvobrvorgbvorgbvooorrbbvbboorvrbrbbgoogorvogrgvvobvbovogvrogooobbgoggroorrobrvobvbborbboovobvgvgvobovrrovvgggrorobvrggorgoggrrovobgrborrorggrgvoborrbggvorgvgooobooogbrrgvvvgbovvbgrgobrvvogbrvvoggvgogbogbogvbrvorbvorvoobobvgobvgbvrgorbobrogggrgogovrobbrgrgrgogbgogvovbvboorgbvgbvvbogvrgggvorvoggvbrrrrgbvbgbboobborbovgogvoobgbgrborgooogvvrrbvovobbvgvgvbovovgbrvbggvrogrovvbgbvbgobobbrbrorrbobvbbgorogggoggggovrbbobvvrvvbbrogobgvrvrbrvgvvggoorrbbogbvrrrbbogrggoborgrobvoobbgvbgbgogvvbvbvbvrrvorbrbbbggvgbggggbvobobogrvvbrgrobvvgoggbbvrgbbrogrooobvoogoovbvovbvobovbgoobvogvovborvrvrorgooorbogggoooggogbrvvgovrbbvborovbbvrrbvvgoggrgvoggbrbobgoggorgbgvgggooovooroorobgooggbobogvoooggogorggorgovgovgoboooggbgoggbgogobrggrovgbrovrgvovvvorogoobgovbrvvogbvbrgborooogrbbovgrbborvorgvgbbooogrvgborvbgvvvrrboorggoggrorogbvroggobovvgbgvvbgrvrobovvrggbovvvrobboogovvgbgogvgbbgobbbbgbg"
ORDER = {
 ["r"] = 0, ["o"] = 1, ["y"] = 2,
 ["g"] = 3, ["b"] = 4, ["v"] = 5, }
ORDER_BACKWARD = {
 [0] = "r", [1] = "o", [2] = "y",
 [3] = "g", [4] = "b", [5] = "v", }

local function distance(a,b)
 local t = (ORDER[b] - ORDER[a])%6
 if t == 0 then
  t = 6
 end
 print(a,b,t)
 return t
end


local function reorder(inp)
  local counts = {
   ["r"] = 0, ["o"] = 0, ["y"] = 0,
   ["g"] = 0, ["b"] = 0, ["v"] = 0,
  }
  for i = 1, (#inp) do
   local t = inp:sub(i,i)
   if t == nil then
    break
   end
   counts[t] = counts[t] + 1
  end
  return string.rep("r", counts["r"])
    .. string.rep("v", counts["v"])
    .. string.rep("b", counts["b"])
    .. string.rep("g", counts["g"])
    .. string.rep("y", counts["y"])
    .. string.rep("o", counts["o"])
end


local function get_total_distance(inp)
  local sum = distance('r', inp:sub(1,1))
  local i = 1
  while i < (#inp) do
    local a = inp:sub(i,i)
    local b = inp:sub(i+1,i+1)
    sum = sum + distance(a,b)
    i = i + 1
  end
  return sum
end

local new = reorder(T)
print(new)
print(get_total_distance(new))
