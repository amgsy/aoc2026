T = io.read("*all")
ORDER = {
 ["r"] = 0, ["o"] = 1, ["y"] = 2,
 ["g"] = 3, ["b"] = 4, ["v"] = 5,
}

local function distance(a,b)
 print(a,b)
 local t = (ORDER[b] - ORDER[a])%6
 if t == 0 then
  t = 6
 end
 return t
end

local function get_total_distance()
  local sum = distance('r', T:sub(1,1))
  local i = 1
  while i < #T-1 do
    local a = T:sub(i,i)
    local b = T:sub(i+1,i+1)
    sum = sum + distance(a,b)
    i = i + 1
  end
  return sum
end

print(get_total_distance())
