import json
E='''Forms
Star Cluster
+12 chips per ★
Milky Way
x1.05 mult per ★
x1.25 mult per ★★★ fish
Morning Star
+12 mult if the leftmost fish is ★★★
North Star
x1.3 mult per ★ on the leftmost fish
Gains +1 mult for every 4 ★ sold
Tiny Choir
Tiny Army
x2 mult if you sell 4+ fish numbered 1-5
Tiny General
x1.13 mult per fish numbered 1-5
Seed Pouch
Gains +4 chips per fish 1-5 sold
Beanstalk
Gains +1 mult for every 3 fish 1-5 sold
First Step
x1.7 mult if you sell an Ace
Coronation
+30 chips per J, Q or K
Three Musketeers
x3 mult if you sell J, Q and K together
Absolute Rule
x1.8 mult if you sell only J, Q, K
Royal Vault
+1 coin per J, Q or K sold (3 per sale)
Tax Day
x1.1 mult per 6 coins held (up to 8 times)
King's Gift
x1.9 mult with exactly one J, Q or K
Mirror
+3 mult per fish with a matching number
Twin Carp
x2 mult for Two Pair or a Full House
Quadruplets
x2.5 mult for 4+ of the same number
Promise Ring
+10 mult for One Pair
Soulmates
x2.3 mult if you sell just 2 fish
Red Thread
Gains +2 mult per sale with matching numbers
One Big Pot
+90 chips for a Family
Big Family
x1.15 mult per fish in a Family
Family Shield
Gains +4 mult per Family sold
+14 mult if you sell all four shapes
Rainbow Flag
x2 mult if you sell all four shapes
Mixed Potion
x1.16 mult per different shape
Rapids
+10 mult for a Straight
Waterfall
Straights add x0.1 mult per point of the top number (K = x2.3)
Long River
Gains +6 mult per Straight sold
Stepping Stones
+6 mult for 4+ different numbers
Leapfrog
x1.9 mult for 3+ fish, all odd or all even
Skipping Stone
x1.6 mult for 5 different numbers
+1 mult per 3 coins held
Big Spender
x1.8 mult with 25+ coins
Flat Broke
x2.1 mult with 4 coins or fewer
+4 coins after each market day
Fishy Bank
Gains +5 mult after each market day
Balance Scale
Each sale costs 2 coins and gives x1.7 mult
+1 mult per empty net slot after the sale
Feather
x1.7 mult if you sell 3 fish or fewer
Quiet Pond
x1.18 mult per release left
Release Charm
+1 mult per 2 fish released this trip
Sea King's Favor
x1.1 mult per 5 fish released this trip (up to 8 times)
Empty Hands
x2.6 mult if you sell just 1 fish
Promise Stamp
+90 chips for a met order
Top Seller
x1.7 mult for a met order
Letter Bundle
+2 mult per order met this trip
Crumpled Note
+10 mult when there is no order
Rebel Flag
x1.7 mult when there is no order
Handshake
x1.6 mult on the first sale of the day
+{} chips per ★
+{} chips per fish numbered 1-5
+{} mult per J, Q or K
+{} mult with matching numbers
+{} mult for a Family
+{} mult for a Straight
+{} mult with 10+ coins
+{} chips per release left
+{} mult for a met order
Prince and Pauper
x1.5 mult if you sell 1-5 and J, Q, K together
Facing Stars
+2 mult per ★ if you sell matching numbers
The Way Home
x1.5 mult for a Straight or a Family
Market Legend
x1.1 mult per 3 orders met (up to 6 times)
Wish on a Star
x1.6 mult once all releases are used
Baby Steps
x1.6 mult if the highest number is 7 or less
Golden Carriage
With a J, Q or K, +2 mult per 5 coins held
Family Likeness
x1.7 mult for a Full House or 4 of a kind
Easygoing Seller
+4 mult per release left
Small Fry
x1.6 mult for matching numbers from 1-5
Star of the Crown
x1.3 mult per ★★★ J, Q or K
Clan Feast
x1.4 mult if you sell a full 5 fish
Marks
(now +{})
Feed the {} to which gear?
The eater gains growth and a {} mark.
The eater gains growth. Gear without a set gives 1 extra.
The fed gear is used up.
path
Evolves!
Growth {} → {} / {}
Fully grown
No room for a {} mark
No new mark
Pick the first form at growth 3 and the last at 9
Never mind
Final form
First form
The {} is evolving!
Next paths
Not in book
New in your book!
Marks awakened!
Feed
Growth {} / {}
No marks
Feed to other gear
Branches from {}
First form of {} gear
Mark secrets
Get two marks to II on one gear to wake a secret. First find: +5 shells
Feed gear in the shop. It evolves at growth 3 and 9. Each new form: +2 shells
Not found yet
Small Sales
Pass the goal selling 3 fish or fewer each time
One Shot
Pass the goal with the first sale of a day
Greedy Net
Pass the goal without releasing any fish
Mixed Sales
Sell 4 different hands
Star Delivery
Sell 12 ★ in total
Tiny Delivery
Sell 9 fish numbered 1-5
Royal Delivery
Sell 6 J, Q or K fish
No Crowns
Pass the goal without selling J, Q or K
Double Day
Earn twice the goal in one day
Making Regulars
Meet 3 customer orders
Hungry Gear
Feed your gear 2 times
Empty Purse
Start a market day with 3 coins or fewer
Within two market days
Within one market day
Dare done! {}. Open the bottle in the shop.
Best gear today
Growth +1
Without this gear you would have earned {} less
This gear cost you {} points
It added nothing to this sale
Best
Points added by each gear
Added this trip: {}
Letter in a Bottle
Your last dare, '{}', failed.
Pick one dare. Do it and you can open the bottle in the shop for gear.
Gold bottle: gear about to evolve
Letter bottle: one of three rare gears
Nothing is lost if you fail
Not this time
Very rare gear
Rare gear
{}% chance
Evolves right away
{} slot is empty
Swap in
Wear
Bottle opened!
{} dare done
Nudge up
Once per bottle, nudge one reel up to swap in the piece below it.
Pick just one
Take 5 coins instead
Buy cheap gear you don't need and feed it to your own. Once it has grown enough, it evolves!
Done! Open in shop
Failed
until tomorrow
until today'''.split('\n')
L=[json.loads(l.split('\t',1)[1]) for l in open('/tmp/i18n/miss_full.txt').read().split('\n')][14:]
assert len(L)==len(E)==226,(len(L),len(E))
en={}
for k,v in zip(L,E):
    assert k.count('{}')==v.count('{}'),(k,v); en[k]=v
json.dump(en,open('/tmp/en763.json','w'),ensure_ascii=False,indent=0)
