/* Karthika Supermarket: "What are you cooking?" The dish wheel on Home and the recipe page.
   Plain JavaScript, no library. karthika.js loads first. The motion values are approved: do not change them.
   Where products come from:
     1. The collection chosen in the section (default handle "cooking-ingredients"). A product belongs to an
        ingredient by its tag, for example "cook-ginger" or "cook-coconut-milk".
     2. Recipe page only: an ingredient without a tagged product is searched in the store by its name.
     3. Nothing found: the wheel leaves it out, the recipe page shows it as not in the store.
   Nothing is invented: names, prices and stock always come from Shopify. */
(() => {
  'use strict';
  const K = window.Karthika;
  if (!K || K.kitchen) return;
  /* 41 dishes for 4 people. k = ingredient (tag "cook-" + k), n + u = amount, g = group, h = most kitchens have it, f = fresh. To add a dish copy a line. */
  const ING = {"fish-curry-masala":{"n":"Fish curry masala","p":"q_spices"},"kashmiri-chilli":{"n":"Kashmiri chilli","p":"u_swadeshi"},"turmeric":{"n":"Turmeric","p":"turmeric"},"mustard-seed":{"n":"Mustard seed","p":"q_spices"},"coconut-milk":{"n":"Coconut milk","p":"coconut"},"coconut-oil":{"n":"Coconut oil","p":"u_premier"},"tamarind":{"n":"Tamarind","p":"n_dates"},"toor-dal":{"n":"Toor dal","p":"u_parliament"},"ghee":{"n":"Ghee","p":"dairy"},"kabuli-chana":{"n":"Kabuli chana","p":"u_parliament"},"atta":{"n":"Atta","p":"g_atta"},"fennel":{"n":"Fennel","p":"u_geo"},"grated-coconut":{"n":"Grated coconut","p":"coconut"},"matta-rice":{"n":"Matta rice","p":"r_matta"},"basmati-rice":{"n":"Basmati rice","p":"r_basmati"},"ponni-rice":{"n":"Ponni rice","p":"r_ponni"},"puttu-podi":{"n":"Puttu podi","p":"r_puttu"},"cooking-oil":{"n":"Cooking oil","p":"a_oil"},"gingelly-oil":{"n":"Gingelly oil","p":"a_oil"},"chilli-powder":{"n":"Chilli powder","p":"u_swadeshi"},"fish":{"n":"Fish","p":"e_fry"},"chicken":{"n":"Chicken","p":"d_chettinad"},"mutton":{"n":"Mutton","p":"e_mutton"},"coriander-powder":{"n":"Coriander powder","p":"u_geo"},"garam-masala":{"n":"Garam masala","p":"cinnamon"},"sambar-powder":{"n":"Sambar powder","p":"q_spices"},"rasam-powder":{"n":"Rasam powder","p":"q_spices"},"chicken-masala":{"n":"Chicken masala","p":"q_spices"},"biryani-masala":{"n":"Biryani masala","p":"q_rice"},"black-pepper":{"n":"Black pepper","p":"u_geo"},"cumin":{"n":"Cumin","p":"q_spices"},"fenugreek":{"n":"Fenugreek","p":"q_spices"},"cardamom":{"n":"Cardamom","p":"u_geo"},"dry-red-chilli":{"n":"Dry red chilli","p":"u_swadeshi"},"jaggery":{"n":"Jaggery","p":"o_sweets"},"sugar":{"n":"Sugar","p":"g_maida"},"salt":{"n":"Salt","p":"g_maida"},"urad-dal":{"n":"Urad dal","p":"u_parliament"},"moong-dal":{"n":"Moong dal","p":"u_parliament"},"chana-dal":{"n":"Chana dal","p":"u_parliament"},"green-gram":{"n":"Green gram","p":"u_parliament"},"rava":{"n":"Rava","p":"g_rava"},"vermicelli":{"n":"Vermicelli","p":"g_vermi"},"sago":{"n":"Sago","p":"g_sago"},"milk":{"n":"Milk","p":"dairy"},"curd":{"n":"Curd","p":"dairy"},"paneer":{"n":"Paneer","p":"y_paneer"},"butter":{"n":"Butter","p":"y_butter"},"tea-powder":{"n":"Tea powder","p":"beverages"},"coffee-powder":{"n":"Coffee powder","p":"a_coffee"},"cashew":{"n":"Cashew","p":"n_cashew"},"raisins":{"n":"Raisins","p":"n_raisin"},"onion":{"n":"Onion","p":"v_onion"},"small-onion":{"n":"Small onion","p":"v_shallot"},"tomato":{"n":"Tomato","p":"v_tomato"},"green-chilli":{"n":"Green chilli","p":"v_chilli"},"ginger":{"n":"Ginger","p":"v_ginger"},"garlic":{"n":"Garlic","p":"v_garlic"},"curry-leaves":{"n":"Curry leaves","p":"v_curryl"},"coriander-leaves":{"n":"Coriander leaves","p":"v_corl"},"drumstick":{"n":"Drumstick","p":"q_veg"},"mixed-vegetables":{"n":"Mixed vegetables","p":"q_veg"},"potato":{"n":"Potato","p":"y_potato"},"ladies-finger":{"n":"Ladies finger","p":"q_veg"},"cabbage":{"n":"Cabbage","p":"q_veg"},"lemon":{"n":"Lemon","p":"o_five"},"eggs":{"n":"Eggs","p":"v_eggs"},"parotta":{"n":"Parotta","p":"u_taste"},"idli-dosa-batter":{"n":"Idli dosa batter","p":"q_breakfast"},"pappadam":{"n":"Pappadam","p":"o_chips"},"appam-podi":{"n":"Appam podi","p":"r_appam"},"prawns":{"n":"Prawns","p":"d_prawn"},"spinach":{"n":"Spinach","p":"v_corl"},"rajma":{"n":"Rajma","p":"u_parliament"},"mushroom":{"n":"Mushroom","p":"q_veg"},"cinnamon":{"n":"Cinnamon","p":"cinnamon"}};
  const DISH = {
    "prawnroast": {"t":"Prawn roast","w":"prawn roast|chemmeen roast","m":30,"im":"d_proast","c":"#ffd0b8","it":[{"k":"prawns","n":500,"u":"g","g":0,"f":1},{"k":"small-onion","n":15,"u":"","g":0,"f":1},{"k":"tomato","n":1,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"garlic","n":6,"u":"cloves","g":0,"f":1},{"k":"curry-leaves","n":2,"u":"sprigs","g":0,"f":1},{"k":"kashmiri-chilli","n":1,"u":"tbsp","g":1},{"k":"coriander-powder","n":1,"u":"tbsp","g":1},{"k":"black-pepper","n":1,"u":"tsp","g":1},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"coconut-oil","n":3,"u":"tbsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Marinate the prawns with the powders and salt.","Soften shallot, ginger and garlic in coconut oil.","Add tomato, cook until thick.","Add prawns and roast open 8 minutes with curry leaves."]},
    "c65": {"t":"Chicken 65","w":"chicken ?65","m":35,"im":"e_c65","c":"#ffc9bd","it":[{"k":"chicken","n":750,"u":"g","g":0,"f":1},{"k":"curd","n":80,"u":"g","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"garlic","n":6,"u":"cloves","g":0,"f":1},{"k":"lemon","n":1,"u":"","g":0,"f":1},{"k":"curry-leaves","n":2,"u":"sprigs","g":0,"f":1},{"k":"green-chilli","n":4,"u":"","g":0,"f":1},{"k":"eggs","n":1,"u":"","g":0,"f":1},{"k":"chicken-masala","n":2,"u":"tbsp","g":1},{"k":"kashmiri-chilli","n":1,"u":"tbsp","g":1},{"k":"cooking-oil","n":250,"u":"ml","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Cut the chicken small. Mix with masala, chilli, curd, ginger, garlic and egg.","Rest 30 minutes.","Fry in hot oil in small batches until crisp.","Fry curry leaves and chilli, toss through with lemon."]},
    "pepperchicken": {"t":"Pepper chicken","w":"pepper chicken|kurumulaku","m":40,"im":"e_pepper","c":"#e6dccb","it":[{"k":"chicken","n":1,"u":"kg","g":0,"f":1},{"k":"onion","n":3,"u":"","g":0,"f":1},{"k":"ginger","n":2,"u":"inch","g":0,"f":1},{"k":"garlic","n":10,"u":"cloves","g":0,"f":1},{"k":"curry-leaves","n":3,"u":"sprigs","g":0,"f":1},{"k":"black-pepper","n":2,"u":"tbsp","g":1},{"k":"garam-masala","n":1,"u":"tsp","g":1},{"k":"fennel","n":1,"u":"tsp","g":1},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"coconut-oil","n":3,"u":"tbsp","g":4,"h":1},{"k":"salt","n":1,"u":"tbsp","g":4,"h":1}],"st":["Marinate the chicken with turmeric, half the pepper and salt.","Brown onion, ginger and garlic in coconut oil.","Add chicken, cover and cook 20 minutes.","Cook open until dry with fennel, garam masala and the rest of the pepper."]},
    "muttonbiryani": {"t":"Mutton biryani","w":"mutton b[ir]+y?[aio]+ni|mutton biryani","m":100,"im":"e_muttonbiryani","c":"#f7d5ae","it":[{"k":"mutton","n":1,"u":"kg","g":0,"f":1},{"k":"onion","n":4,"u":"","g":0,"f":1},{"k":"tomato","n":3,"u":"","g":0,"f":1},{"k":"curd","n":200,"u":"g","g":0,"f":1},{"k":"ginger","n":2,"u":"inch","g":0,"f":1},{"k":"garlic","n":12,"u":"cloves","g":0,"f":1},{"k":"green-chilli","n":5,"u":"","g":0,"f":1},{"k":"coriander-leaves","n":1,"u":"bunch","g":0,"f":1},{"k":"biryani-masala","n":3,"u":"tbsp","g":1},{"k":"cardamom","n":6,"u":"","g":1},{"k":"cinnamon","n":2,"u":"sticks","g":1},{"k":"ghee","n":4,"u":"tbsp","g":2},{"k":"basmati-rice","n":600,"u":"g","g":3},{"k":"salt","n":2,"u":"tbsp","g":4,"h":1}],"st":["Marinate the mutton in curd and biryani masala.","Fry onion golden. Pressure cook the mutton with ginger, garlic and tomato.","Boil the rice three quarters done with cardamom and cinnamon.","Layer, add ghee and coriander, and dum for 25 minutes."]},
    "prawn": {"t":"Kerala prawn curry","w":"prawn|chemmeen|shrimp","m":35,"im":"d_prawn","c":"#ffcfc2","it":[{"k":"prawns","n":500,"u":"g","g":0,"f":1},{"k":"small-onion","n":10,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"garlic","n":6,"u":"cloves","g":0,"f":1},{"k":"curry-leaves","n":2,"u":"sprigs","g":0,"f":1},{"k":"fish-curry-masala","n":2,"u":"tbsp","g":1},{"k":"kashmiri-chilli","n":1,"u":"tbsp","g":1},{"k":"tamarind","n":30,"u":"g","g":2},{"k":"coconut-milk","n":200,"u":"ml","g":2},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"coconut-oil","n":2,"u":"tbsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Soak the tamarind and clean the prawns.","Fry shallot, ginger, garlic and curry leaves, then the masala.","Add tamarind water, salt and prawns. Cook 8 minutes.","Stir in coconut milk and turn off."]},
    "molee": {"t":"Fish molee","w":"molee|moilee|moily","m":30,"im":"d_molee","c":"#fff0b4","it":[{"k":"fish","n":500,"u":"g","g":0,"f":1},{"k":"onion","n":2,"u":"","g":0,"f":1},{"k":"tomato","n":1,"u":"","g":0,"f":1},{"k":"green-chilli","n":4,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"garlic","n":4,"u":"cloves","g":0,"f":1},{"k":"lemon","n":1,"u":"","g":0,"f":1},{"k":"curry-leaves","n":2,"u":"sprigs","g":0,"f":1},{"k":"black-pepper","n":1,"u":"tsp","g":1},{"k":"coconut-milk","n":400,"u":"ml","g":2},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"coconut-oil","n":2,"u":"tbsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Rub the fish with turmeric, pepper and lemon. Fry lightly.","Soften onion, chilli, ginger and garlic.","Add half the coconut milk and the fish. Simmer 8 minutes.","Add the rest of the milk and tomato, heat without boiling."]},
    "chettinad": {"t":"Chettinad chicken","w":"chettinad|chettinadu","m":50,"im":"d_chettinad","c":"#f0cfb6","it":[{"k":"chicken","n":1,"u":"kg","g":0,"f":1},{"k":"grated-coconut","n":100,"u":"g","g":0,"f":1},{"k":"onion","n":3,"u":"","g":0,"f":1},{"k":"tomato","n":2,"u":"","g":0,"f":1},{"k":"ginger","n":2,"u":"inch","g":0,"f":1},{"k":"garlic","n":8,"u":"cloves","g":0,"f":1},{"k":"curry-leaves","n":2,"u":"sprigs","g":0,"f":1},{"k":"black-pepper","n":2,"u":"tsp","g":1},{"k":"fennel","n":2,"u":"tsp","g":1},{"k":"coriander-powder","n":2,"u":"tbsp","g":1},{"k":"dry-red-chilli","n":6,"u":"","g":1},{"k":"cinnamon","n":1,"u":"stick","g":1},{"k":"gingelly-oil","n":3,"u":"tbsp","g":2},{"k":"salt","n":1,"u":"tbsp","g":4,"h":1}],"st":["Roast pepper, chilli, cinnamon and coconut. Grind with the powders.","Brown onion, ginger and garlic in gingelly oil.","Add tomato, chicken and the ground masala.","Cover and cook 30 minutes. Finish with curry leaves."]},
    "butterchicken": {"t":"Butter chicken","w":"butter chicken|murgh makhani","m":45,"im":"d_butterchicken","c":"#ffd2b3","it":[{"k":"chicken","n":1,"u":"kg","g":0,"f":1},{"k":"curd","n":150,"u":"g","g":0,"f":1},{"k":"butter","n":80,"u":"g","g":0,"f":1},{"k":"tomato","n":6,"u":"","g":0,"f":1},{"k":"ginger","n":2,"u":"inch","g":0,"f":1},{"k":"garlic","n":8,"u":"cloves","g":0,"f":1},{"k":"milk","n":150,"u":"ml","g":0,"f":1},{"k":"kashmiri-chilli","n":1,"u":"tbsp","g":1},{"k":"garam-masala","n":2,"u":"tsp","g":1},{"k":"cashew","n":30,"u":"g","g":2},{"k":"sugar","n":1,"u":"tsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Marinate the chicken in curd, chilli and salt. Fry until brown.","Cook tomato, cashew, ginger and garlic. Grind smooth.","Melt butter, add the paste and simmer 10 minutes.","Add chicken, garam masala and milk. Simmer 8 minutes."]},
    "kurma": {"t":"Vegetable kurma","w":"kurma|korma|kuruma","m":35,"im":"d_kurma","c":"#dcedb9","it":[{"k":"mixed-vegetables","n":500,"u":"g","g":0,"f":1},{"k":"potato","n":2,"u":"","g":0,"f":1},{"k":"grated-coconut","n":100,"u":"g","g":0,"f":1},{"k":"green-chilli","n":4,"u":"","g":0,"f":1},{"k":"onion","n":2,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"garlic","n":4,"u":"cloves","g":0,"f":1},{"k":"coriander-leaves","n":1,"u":"bunch","g":0,"f":1},{"k":"fennel","n":1,"u":"tsp","g":1},{"k":"cinnamon","n":1,"u":"stick","g":1},{"k":"cardamom","n":3,"u":"","g":1},{"k":"cashew","n":20,"u":"g","g":2},{"k":"cooking-oil","n":2,"u":"tbsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Grind coconut, cashew, fennel and chilli.","Fry cinnamon, cardamom, onion, ginger and garlic.","Add the vegetables and water. Cook 12 minutes.","Stir in the paste, simmer 5 minutes, add coriander."]},
    "moru": {"t":"Moru curry","w":"moru|pulissery|kadhi","m":20,"im":"d_moru","c":"#fff0a8","it":[{"k":"curd","n":500,"u":"g","g":0,"f":1},{"k":"grated-coconut","n":100,"u":"g","g":0,"f":1},{"k":"green-chilli","n":3,"u":"","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"cumin","n":0.5,"u":"tsp","g":1},{"k":"fenugreek","n":0.25,"u":"tsp","g":1},{"k":"dry-red-chilli","n":2,"u":"","g":1},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"mustard-seed","n":1,"u":"tsp","g":4,"h":1},{"k":"coconut-oil","n":1,"u":"tbsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Grind coconut, cumin and chilli with turmeric.","Heat the paste with a little water.","Lower the heat, whisk in the curd, do not boil.","Temper mustard, fenugreek, chilli and curry leaves."]},
    "palak": {"t":"Palak paneer","w":"palak|spinach|keerai","m":30,"im":"d_palak","c":"#cfeab9","it":[{"k":"spinach","n":500,"u":"g","g":0,"f":1},{"k":"paneer","n":250,"u":"g","g":0,"f":1},{"k":"onion","n":1,"u":"","g":0,"f":1},{"k":"tomato","n":1,"u":"","g":0,"f":1},{"k":"green-chilli","n":2,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"garlic","n":5,"u":"cloves","g":0,"f":1},{"k":"butter","n":20,"u":"g","g":0,"f":1},{"k":"cumin","n":1,"u":"tsp","g":1},{"k":"garam-masala","n":1,"u":"tsp","g":1},{"k":"salt","n":1.5,"u":"tsp","g":4,"h":1}],"st":["Blanch the spinach 2 minutes and grind.","Fry cumin, onion, ginger, garlic and chilli in butter.","Add tomato, then the spinach. Simmer 5 minutes.","Add paneer and garam masala."]},
    "rajmam": {"t":"Rajma masala","w":"rajma|kidney bean","m":50,"im":"d_rajma","c":"#f5cabd","it":[{"k":"onion","n":2,"u":"","g":0,"f":1},{"k":"tomato","n":4,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"garlic","n":6,"u":"cloves","g":0,"f":1},{"k":"coriander-leaves","n":1,"u":"bunch","g":0,"f":1},{"k":"cumin","n":1,"u":"tsp","g":1},{"k":"coriander-powder","n":1,"u":"tbsp","g":1},{"k":"chilli-powder","n":1,"u":"tsp","g":1},{"k":"garam-masala","n":1,"u":"tsp","g":1},{"k":"ghee","n":2,"u":"tbsp","g":2},{"k":"rajma","n":300,"u":"g","g":3},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Soak the rajma overnight and pressure cook.","Fry cumin, onion, ginger and garlic in ghee.","Add tomato and powders until thick.","Add rajma with its water, simmer 15 minutes."]},
    "mushroom": {"t":"Mushroom masala","w":"mushroom|koon","m":25,"im":"d_mushroom","c":"#eadfcb","it":[{"k":"mushroom","n":400,"u":"g","g":0,"f":1},{"k":"onion","n":2,"u":"","g":0,"f":1},{"k":"tomato","n":2,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"garlic","n":5,"u":"cloves","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"coriander-powder","n":2,"u":"tsp","g":1},{"k":"chilli-powder","n":1,"u":"tsp","g":1},{"k":"garam-masala","n":1,"u":"tsp","g":1},{"k":"coconut-oil","n":2,"u":"tbsp","g":4,"h":1},{"k":"salt","n":1.5,"u":"tsp","g":4,"h":1}],"st":["Slice the mushrooms.","Brown onion, ginger and garlic.","Add powders and tomato until soft.","Add mushrooms, cook open 8 minutes with curry leaves."]},
    "fry": {"t":"Fish fry","w":"fish fry|meen varuthathu|varuval","m":25,"im":"e_fry","c":"#ffd2a8","it":[{"k":"fish","n":500,"u":"g","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"garlic","n":5,"u":"cloves","g":0,"f":1},{"k":"lemon","n":1,"u":"","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"kashmiri-chilli","n":1,"u":"tbsp","g":1},{"k":"black-pepper","n":1,"u":"tsp","g":1},{"k":"coconut-oil","n":4,"u":"tbsp","g":2},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Grind ginger and garlic with the powders and lemon.","Coat the fish and rest 20 minutes.","Shallow fry in coconut oil, 4 minutes a side.","Add curry leaves to the pan at the end."]},
    "biryani": {"t":"Chicken biryani","w":"biryani|biriyani|briyani","m":75,"im":"e_biryani","c":"#ffe1a8","it":[{"k":"chicken","n":1,"u":"kg","g":0,"f":1},{"k":"onion","n":4,"u":"","g":0,"f":1},{"k":"tomato","n":3,"u":"","g":0,"f":1},{"k":"curd","n":200,"u":"g","g":0,"f":1},{"k":"ginger","n":2,"u":"inch","g":0,"f":1},{"k":"garlic","n":10,"u":"cloves","g":0,"f":1},{"k":"green-chilli","n":4,"u":"","g":0,"f":1},{"k":"coriander-leaves","n":1,"u":"bunch","g":0,"f":1},{"k":"biryani-masala","n":2,"u":"tbsp","g":1},{"k":"cardamom","n":6,"u":"","g":1},{"k":"ghee","n":3,"u":"tbsp","g":2},{"k":"basmati-rice","n":600,"u":"g","g":3},{"k":"salt","n":2,"u":"tbsp","g":4,"h":1}],"st":["Marinate chicken in curd and biryani masala.","Fry onion golden. Cook the chicken with ginger, garlic and tomato.","Boil the rice three quarters done with cardamom.","Layer, add ghee and coriander, and dum for 20 minutes."]},
    "parotta": {"t":"Parotta and chicken curry","w":"parotta|porotta|paratha","m":45,"im":"a_atta","c":"#fbdfb4","it":[{"k":"parotta","n":3,"u":"packs","g":0,"f":1},{"k":"chicken","n":1,"u":"kg","g":0,"f":1},{"k":"onion","n":3,"u":"","g":0,"f":1},{"k":"tomato","n":2,"u":"","g":0,"f":1},{"k":"ginger","n":2,"u":"inch","g":0,"f":1},{"k":"garlic","n":8,"u":"cloves","g":0,"f":1},{"k":"curry-leaves","n":2,"u":"sprigs","g":0,"f":1},{"k":"chicken-masala","n":3,"u":"tbsp","g":1},{"k":"coconut-oil","n":3,"u":"tbsp","g":4,"h":1},{"k":"salt","n":1,"u":"tbsp","g":4,"h":1}],"st":["Make the chicken curry: onion, ginger, garlic, masala, tomato, chicken.","Cook 25 minutes.","Heat the parottas on a hot pan.","Crush lightly and serve."]},
    "appam": {"t":"Appam and vegetable stew","w":"appam|stew|ishtu","m":40,"im":"q_breakfast","c":"#e0efcf","it":[{"k":"mixed-vegetables","n":400,"u":"g","g":0,"f":1},{"k":"potato","n":2,"u":"","g":0,"f":1},{"k":"onion","n":1,"u":"","g":0,"f":1},{"k":"green-chilli","n":3,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"cardamom","n":4,"u":"","g":1},{"k":"coconut-milk","n":400,"u":"ml","g":2},{"k":"appam-podi","n":500,"u":"g","g":3},{"k":"coconut-oil","n":2,"u":"tbsp","g":4,"h":1},{"k":"sugar","n":1,"u":"tbsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Mix and ferment the appam batter.","Soften onion, chilli, ginger and cardamom.","Add vegetables and thin coconut milk, cook, then add thick milk.","Pour the batter in a hot appam pan and cover."]},
    "kadala": {"t":"Puttu and kadala curry","w":"puttu|kadala","m":50,"im":"d_kadala","c":"#f3e6cf","it":[{"k":"grated-coconut","n":200,"u":"g","g":0,"f":1},{"k":"small-onion","n":10,"u":"","g":0,"f":1},{"k":"curry-leaves","n":2,"u":"sprigs","g":0,"f":1},{"k":"coriander-powder","n":1,"u":"tbsp","g":1},{"k":"chilli-powder","n":1,"u":"tsp","g":1},{"k":"puttu-podi","n":500,"u":"g","g":3},{"k":"green-gram","n":250,"u":"g","g":3},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"mustard-seed","n":1,"u":"tsp","g":4,"h":1},{"k":"coconut-oil","n":2,"u":"tbsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Soak the peas and pressure cook.","Fry shallot and powders, add the peas and simmer.","Damp the puttu podi with salted water.","Layer with coconut and steam 5 minutes."]},
    "sagopay": {"t":"Sabudana payasam","w":"sago|sabudana|javvarisi","m":40,"im":"f_payasam","c":"#f6e6d6","it":[{"k":"cardamom","n":3,"u":"","g":1},{"k":"jaggery","n":250,"u":"g","g":2},{"k":"coconut-milk","n":400,"u":"ml","g":2},{"k":"ghee","n":1,"u":"tbsp","g":2},{"k":"cashew","n":20,"u":"g","g":2},{"k":"sago","n":150,"u":"g","g":3}],"st":["Cook the sago until clear.","Add melted jaggery and simmer.","Stir in coconut milk on low.","Top with fried cashew and cardamom."]},
    "venpongal": {"t":"Ven pongal","w":"ven ?pongal|khara pongal","m":35,"im":"p_pongal","c":"#fff0b0","it":[{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"black-pepper","n":1,"u":"tsp","g":1},{"k":"cumin","n":1,"u":"tsp","g":1},{"k":"cashew","n":20,"u":"g","g":2},{"k":"ghee","n":4,"u":"tbsp","g":2},{"k":"ponni-rice","n":1,"u":"cups","g":3},{"k":"moong-dal","n":100,"u":"g","g":3},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Cook rice and dal very soft with salt.","Fry pepper, cumin and cashew in ghee.","Add ginger and curry leaves.","Mix through and serve hot."]},
    "fish": {"t":"Kerala fish curry","w":"fish|meen|ayala","m":40,"im":"e_fish","c":"#ffd3bd","it":[{"k":"fish","n":500,"u":"g","g":0,"f":1},{"k":"small-onion","n":10,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"garlic","n":6,"u":"cloves","g":0,"f":1},{"k":"curry-leaves","n":2,"u":"sprigs","g":0,"f":1},{"k":"fish-curry-masala","n":2,"u":"tbsp","g":1},{"k":"kashmiri-chilli","n":1,"u":"tbsp","g":1},{"k":"fenugreek","n":0.25,"u":"tsp","g":1},{"k":"tamarind","n":30,"u":"g","g":2},{"k":"coconut-milk","n":200,"u":"ml","g":2},{"k":"matta-rice","n":2,"u":"cups","g":3},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"mustard-seed","n":1,"u":"tsp","g":4,"h":1},{"k":"coconut-oil","n":3,"u":"tbsp","g":4,"h":1},{"k":"salt","n":1,"u":"tbsp","g":4,"h":1}],"st":["Soak the tamarind. Splutter mustard and fenugreek in coconut oil.","Fry shallot, ginger, garlic and curry leaves, then the masala on low.","Add tamarind water and salt. Boil, then add the fish.","Cook 12 minutes, stir in coconut milk, turn off before it boils."]},
    "chicken": {"t":"Chicken curry","w":"chicken(?!.*(biryani|65|fry))|kozhi|koli","m":50,"im":"e_chicken","c":"#ffdcae","it":[{"k":"chicken","n":1,"u":"kg","g":0,"f":1},{"k":"onion","n":3,"u":"","g":0,"f":1},{"k":"tomato","n":2,"u":"","g":0,"f":1},{"k":"ginger","n":2,"u":"inch","g":0,"f":1},{"k":"garlic","n":10,"u":"cloves","g":0,"f":1},{"k":"green-chilli","n":3,"u":"","g":0,"f":1},{"k":"curry-leaves","n":2,"u":"sprigs","g":0,"f":1},{"k":"chicken-masala","n":3,"u":"tbsp","g":1},{"k":"garam-masala","n":1,"u":"tsp","g":1},{"k":"coconut-milk","n":200,"u":"ml","g":2},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"coconut-oil","n":3,"u":"tbsp","g":4,"h":1},{"k":"salt","n":1,"u":"tbsp","g":4,"h":1}],"st":["Marinate the chicken with turmeric, masala and salt.","Brown the onion, then add ginger, garlic, chilli and tomato.","Add chicken, cover and cook 25 minutes.","Finish with coconut milk, garam masala and curry leaves."]},
    "sambar": {"t":"Sambar","w":"sambar|sambhar","m":45,"im":"f_sambar","c":"#ffdfb0","it":[{"k":"drumstick","n":2,"u":"","g":0,"f":1},{"k":"mixed-vegetables","n":300,"u":"g","g":0,"f":1},{"k":"small-onion","n":8,"u":"","g":0,"f":1},{"k":"tomato","n":1,"u":"","g":0,"f":1},{"k":"curry-leaves","n":2,"u":"sprigs","g":0,"f":1},{"k":"sambar-powder","n":3,"u":"tbsp","g":1},{"k":"dry-red-chilli","n":2,"u":"","g":1},{"k":"tamarind","n":20,"u":"g","g":2},{"k":"toor-dal","n":200,"u":"g","g":3},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"mustard-seed","n":1,"u":"tsp","g":4,"h":1},{"k":"cooking-oil","n":2,"u":"tbsp","g":4,"h":1},{"k":"salt","n":1,"u":"tbsp","g":4,"h":1}],"st":["Pressure cook the dal with turmeric.","Boil the vegetables in tamarind water with sambar powder.","Add the dal and simmer 10 minutes.","Temper mustard, chilli and curry leaves. Pour over."]},
    "dal": {"t":"Dal curry","w":"dal|dhal|parippu","m":30,"im":"f_dal","c":"#ffe9a6","it":[{"k":"garlic","n":5,"u":"cloves","g":0,"f":1},{"k":"tomato","n":1,"u":"","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"cumin","n":1,"u":"tsp","g":1},{"k":"dry-red-chilli","n":2,"u":"","g":1},{"k":"ghee","n":1,"u":"tbsp","g":2},{"k":"toor-dal","n":200,"u":"g","g":3},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"mustard-seed","n":1,"u":"tsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Cook the dal soft with turmeric and tomato.","Heat ghee, add mustard, cumin, garlic and chilli.","Pour into the dal with curry leaves.","Simmer 3 minutes."]},
    "rasam": {"t":"Tomato rasam","w":"rasam","m":25,"im":"d_rasam","c":"#ffd0bd","it":[{"k":"tomato","n":3,"u":"","g":0,"f":1},{"k":"garlic","n":4,"u":"cloves","g":0,"f":1},{"k":"coriander-leaves","n":1,"u":"bunch","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"rasam-powder","n":2,"u":"tbsp","g":1},{"k":"black-pepper","n":0.5,"u":"tsp","g":1},{"k":"tamarind","n":20,"u":"g","g":2},{"k":"toor-dal","n":50,"u":"g","g":3},{"k":"mustard-seed","n":1,"u":"tsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Cook the dal soft.","Boil tomato, tamarind, rasam powder, pepper and garlic.","Add dal water and heat until it froths.","Temper mustard and curry leaves, add coriander."]},
    "avial": {"t":"Avial","w":"avial|aviyal","m":35,"im":"d_avial","c":"#d5ecbf","it":[{"k":"mixed-vegetables","n":600,"u":"g","g":0,"f":1},{"k":"drumstick","n":2,"u":"","g":0,"f":1},{"k":"grated-coconut","n":200,"u":"g","g":0,"f":1},{"k":"curd","n":150,"u":"g","g":0,"f":1},{"k":"green-chilli","n":4,"u":"","g":0,"f":1},{"k":"curry-leaves","n":2,"u":"sprigs","g":0,"f":1},{"k":"cumin","n":1,"u":"tsp","g":1},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"coconut-oil","n":2,"u":"tbsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Cut the vegetables long and cook with turmeric and salt.","Grind coconut, cumin and chilli, coarse.","Add to the vegetables and steam 5 minutes.","Fold in curd, coconut oil and curry leaves."]},
    "thoran": {"t":"Cabbage thoran","w":"thoran|poriyal|cabbage","m":20,"im":"coconut","c":"#e2f0cc","it":[{"k":"cabbage","n":1,"u":"","g":0,"f":1},{"k":"grated-coconut","n":100,"u":"g","g":0,"f":1},{"k":"green-chilli","n":3,"u":"","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"mustard-seed","n":1,"u":"tsp","g":4,"h":1},{"k":"turmeric","n":0.25,"u":"tsp","g":4,"h":1},{"k":"coconut-oil","n":1,"u":"tbsp","g":4,"h":1},{"k":"salt","n":1,"u":"tsp","g":4,"h":1}],"st":["Splutter mustard in coconut oil.","Add chilli, curry leaves and chopped cabbage.","Cover and cook 8 minutes.","Fold in grated coconut."]},
    "mutton": {"t":"Mutton curry","w":"mutton|lamb","m":70,"im":"e_mutton","c":"#f3cdb9","it":[{"k":"mutton","n":1,"u":"kg","g":0,"f":1},{"k":"onion","n":3,"u":"","g":0,"f":1},{"k":"tomato","n":2,"u":"","g":0,"f":1},{"k":"ginger","n":2,"u":"inch","g":0,"f":1},{"k":"garlic","n":10,"u":"cloves","g":0,"f":1},{"k":"curry-leaves","n":2,"u":"sprigs","g":0,"f":1},{"k":"coriander-powder","n":2,"u":"tbsp","g":1},{"k":"chilli-powder","n":1,"u":"tbsp","g":1},{"k":"garam-masala","n":2,"u":"tsp","g":1},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"coconut-oil","n":3,"u":"tbsp","g":4,"h":1},{"k":"salt","n":1,"u":"tbsp","g":4,"h":1}],"st":["Marinate the mutton with the powders.","Brown onion, ginger and garlic.","Pressure cook with tomato for 5 to 6 whistles.","Reduce the gravy and add curry leaves."]},
    "egg": {"t":"Egg roast","w":"egg|mutta|muttai","m":30,"im":"e_egg","c":"#ffdcb3","it":[{"k":"eggs","n":6,"u":"","g":0,"f":1},{"k":"onion","n":3,"u":"","g":0,"f":1},{"k":"tomato","n":2,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"garlic","n":5,"u":"cloves","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"chilli-powder","n":2,"u":"tsp","g":1},{"k":"coriander-powder","n":1,"u":"tsp","g":1},{"k":"garam-masala","n":0.5,"u":"tsp","g":1},{"k":"coconut-oil","n":2,"u":"tbsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Boil the eggs.","Cook onion down slowly in coconut oil.","Add ginger, garlic, powders and tomato.","Roll the halved eggs in the masala."]},
    "chana": {"t":"Chana masala","w":"chana|channa|chole","m":45,"im":"f_chana","c":"#f6e2b8","it":[{"k":"onion","n":2,"u":"","g":0,"f":1},{"k":"tomato","n":3,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"garlic","n":5,"u":"cloves","g":0,"f":1},{"k":"coriander-leaves","n":1,"u":"bunch","g":0,"f":1},{"k":"garam-masala","n":2,"u":"tsp","g":1},{"k":"coriander-powder","n":1,"u":"tbsp","g":1},{"k":"chilli-powder","n":1,"u":"tsp","g":1},{"k":"cumin","n":1,"u":"tsp","g":1},{"k":"kabuli-chana","n":300,"u":"g","g":3},{"k":"cooking-oil","n":2,"u":"tbsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Soak the chana overnight and pressure cook.","Fry cumin, onion, ginger and garlic.","Add tomato and powders until the oil shows.","Add chana and simmer 10 minutes."]},
    "dosa": {"t":"Idli and dosa breakfast","w":"idli|idly|dosa|thosai","m":30,"im":"q_breakfast","c":"#d8ecc0","it":[{"k":"idli-dosa-batter","n":1,"u":"kg","g":0,"f":1},{"k":"grated-coconut","n":100,"u":"g","g":0,"f":1},{"k":"green-chilli","n":3,"u":"","g":0,"f":1},{"k":"tomato","n":2,"u":"","g":0,"f":1},{"k":"small-onion","n":8,"u":"","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"sambar-powder","n":2,"u":"tbsp","g":1},{"k":"toor-dal","n":100,"u":"g","g":3},{"k":"mustard-seed","n":1,"u":"tsp","g":4,"h":1},{"k":"cooking-oil","n":2,"u":"tbsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Steam idlis or spread dosas from the batter.","Cook dal with sambar powder, tomato and shallot.","Grind coconut and chilli for chutney.","Temper mustard and curry leaves for both."]},
    "upma": {"t":"Rava upma","w":"upma|uppuma","m":20,"im":"q_breakfast","c":"#fdeabf","it":[{"k":"onion","n":1,"u":"","g":0,"f":1},{"k":"green-chilli","n":2,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"ghee","n":2,"u":"tbsp","g":2},{"k":"rava","n":250,"u":"g","g":3},{"k":"urad-dal","n":1,"u":"tbsp","g":3},{"k":"mustard-seed","n":1,"u":"tsp","g":4,"h":1},{"k":"salt","n":1.5,"u":"tsp","g":4,"h":1}],"st":["Dry roast the rava.","Temper mustard and urad dal, add onion, chilli and ginger.","Boil salted water.","Stir in the rava and cover 3 minutes."]},
    "paneer": {"t":"Paneer butter masala","w":"paneer","m":35,"im":"d_paneer","c":"#ffd8b8","it":[{"k":"paneer","n":400,"u":"g","g":0,"f":1},{"k":"butter","n":50,"u":"g","g":0,"f":1},{"k":"tomato","n":5,"u":"","g":0,"f":1},{"k":"onion","n":2,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"garlic","n":6,"u":"cloves","g":0,"f":1},{"k":"coriander-leaves","n":1,"u":"bunch","g":0,"f":1},{"k":"garam-masala","n":1,"u":"tsp","g":1},{"k":"kashmiri-chilli","n":2,"u":"tsp","g":1},{"k":"cashew","n":30,"u":"g","g":2},{"k":"sugar","n":1,"u":"tsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Boil tomato, onion and cashew. Grind smooth.","Melt butter with ginger, garlic and chilli.","Add the paste and cook 8 minutes.","Add paneer, garam masala and coriander."]},
    "lemonrice": {"t":"Lemon rice","w":"lemon rice|elumichai","m":20,"im":"d_lemonrice","c":"#fff2a6","it":[{"k":"lemon","n":2,"u":"","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"dry-red-chilli","n":2,"u":"","g":1},{"k":"gingelly-oil","n":2,"u":"tbsp","g":2},{"k":"ponni-rice","n":2,"u":"cups","g":3},{"k":"chana-dal","n":1,"u":"tbsp","g":3},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"mustard-seed","n":1,"u":"tsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Cook the rice and cool it.","Temper mustard, dal, chilli and curry leaves.","Add turmeric and take off the heat.","Toss with rice, lemon juice and salt."]},
    "curdrice": {"t":"Curd rice","w":"curd rice|thayir","m":20,"im":"rice","c":"#dfeaf7","it":[{"k":"curd","n":400,"u":"g","g":0,"f":1},{"k":"milk","n":200,"u":"ml","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"green-chilli","n":2,"u":"","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"ponni-rice","n":1.5,"u":"cups","g":3},{"k":"mustard-seed","n":1,"u":"tsp","g":4,"h":1},{"k":"cooking-oil","n":1,"u":"tbsp","g":4,"h":1},{"k":"salt","n":1.5,"u":"tsp","g":4,"h":1}],"st":["Cook the rice soft and mash lightly.","Mix in milk, curd and salt when warm.","Temper mustard, ginger, chilli and curry leaves.","Pour over and chill."]},
    "pongal": {"t":"Sakkarai pongal","w":"sakkarai|sweet pongal|pongal","m":45,"im":"p_pongal","c":"#ffe59c","it":[{"k":"milk","n":500,"u":"ml","g":0,"f":1},{"k":"cardamom","n":4,"u":"","g":1},{"k":"jaggery","n":250,"u":"g","g":2},{"k":"ghee","n":4,"u":"tbsp","g":2},{"k":"cashew","n":30,"u":"g","g":2},{"k":"raisins","n":30,"u":"g","g":2},{"k":"ponni-rice","n":1,"u":"cups","g":3},{"k":"moong-dal","n":80,"u":"g","g":3}],"st":["Roast the dal, cook with rice and milk until soft.","Melt jaggery in a little water and strain.","Stir into the rice and simmer.","Fry cashew and raisin in ghee, add with cardamom."]},
    "payasam": {"t":"Semiya payasam","w":"payasam|kheer|payasa","m":30,"im":"f_payasam","c":"#fbe3cb","it":[{"k":"milk","n":1,"u":"L","g":0,"f":1},{"k":"cardamom","n":4,"u":"","g":1},{"k":"ghee","n":2,"u":"tbsp","g":2},{"k":"cashew","n":25,"u":"g","g":2},{"k":"raisins","n":25,"u":"g","g":2},{"k":"vermicelli","n":200,"u":"g","g":3},{"k":"sugar","n":200,"u":"g","g":4,"h":1}],"st":["Fry cashew and raisin in ghee, keep aside.","Boil the milk, add vermicelli.","Cook 8 minutes, add sugar.","Finish with cardamom and the nuts."]},
    "chai": {"t":"Masala chai","w":"chai|tea","m":10,"im":"beverages","c":"#ffddb8","it":[{"k":"milk","n":500,"u":"ml","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"cardamom","n":3,"u":"","g":1},{"k":"tea-powder","n":4,"u":"tsp","g":2},{"k":"sugar","n":4,"u":"tsp","g":4,"h":1}],"st":["Crush ginger and cardamom.","Boil with water and tea.","Add milk and bring to a rise twice.","Strain and sweeten."]},
    "coffee": {"t":"Filter coffee","w":"coffee|kaapi|kapi","m":15,"im":"a_coffee","c":"#ecd8c4","it":[{"k":"milk","n":400,"u":"ml","g":0,"f":1},{"k":"coffee-powder","n":4,"u":"tbsp","g":2},{"k":"sugar","n":4,"u":"tsp","g":4,"h":1}],"st":["Put the powder in the filter.","Pour hot water and let the decoction drip.","Boil the milk.","Mix with decoction and sugar."]},
    "okrafry": {"t":"Ladies finger fry","w":"ladies finger|okra|vendakka|bhindi","m":20,"im":"q_veg","c":"#cfe9b8","it":[{"k":"ladies-finger","n":500,"u":"g","g":0,"f":1},{"k":"onion","n":1,"u":"","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"chilli-powder","n":1,"u":"tsp","g":1},{"k":"turmeric","n":0.25,"u":"tsp","g":4,"h":1},{"k":"mustard-seed","n":1,"u":"tsp","g":4,"h":1},{"k":"cooking-oil","n":2,"u":"tbsp","g":4,"h":1},{"k":"salt","n":1,"u":"tsp","g":4,"h":1}],"st":["Wipe and slice the okra.","Temper mustard and curry leaves, add onion.","Add okra and fry open.","Add powders and salt at the end."]},
    "potato": {"t":"Potato masala","w":"potato|aloo|urulai","m":30,"im":"d_kurma","c":"#fbe6b5","it":[{"k":"potato","n":6,"u":"","g":0,"f":1},{"k":"onion","n":2,"u":"","g":0,"f":1},{"k":"green-chilli","n":3,"u":"","g":0,"f":1},{"k":"ginger","n":1,"u":"inch","g":0,"f":1},{"k":"curry-leaves","n":1,"u":"sprigs","g":0,"f":1},{"k":"urad-dal","n":1,"u":"tsp","g":3},{"k":"turmeric","n":0.5,"u":"tsp","g":4,"h":1},{"k":"mustard-seed","n":1,"u":"tsp","g":4,"h":1},{"k":"cooking-oil","n":2,"u":"tbsp","g":4,"h":1},{"k":"salt","n":2,"u":"tsp","g":4,"h":1}],"st":["Boil and crumble the potatoes.","Temper mustard and urad dal.","Soften onion, chilli and ginger with turmeric.","Add potato and a splash of water."]}
  };
  const TABS = [{"t":"Non-veg","im":"e_chicken","l":["fish","chicken","mutton","prawn","biryani","butterchicken","egg","molee","chettinad","fry","c65","prawnroast","pepperchicken","muttonbiryani"]},{"t":"Veg curries","im":"d_palak","l":["sambar","palak","dal","paneer","rajmam","kurma","chana","moru","mushroom","rasam","avial"]},{"t":"Breakfast","im":"q_breakfast","l":["dosa","kadala","parotta","appam","venpongal","upma"]},{"t":"Rice","im":"q_rice","l":["biryani","lemonrice","curdrice","muttonbiryani","venpongal"]},{"t":"Vegetables","im":"q_veg","l":["avial","thoran","potato","okrafry"]},{"t":"Sweets","im":"o_sweets","l":["payasam","pongal","sagopay"]},{"t":"Tea","im":"beverages","l":["chai","coffee"]}];
  const POP = ["chicken","sambar","biryani","prawn","mutton","dal","butterchicken","payasam","palak"];
  const WP = ['M396 88C330 40 262 22 188 24C116 26 60 46 -14 92','M404 66C340 34 286 40 232 44C150 50 96 70 60 62C40 57 42 40 58 42C70 44 66 58 52 58','M398 106C322 74 270 66 196 68C118 70 52 84 -16 112','M392 44C330 14 250 6 190 10C128 14 78 26 -10 66'];
  const { $, $$, money, calm, root, app } = K.kit;
  const me = $('#k-cook'), base = me.dataset.js.replace(/karthika-cook\.js.*$/, '');
  const pic = (n) => base + 'karthika-' + n.replace(/_/g, '-') + '.webp';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const GROUPS = ['Fresh and frozen', 'Masala and spices', 'Coconut, oil and more', 'Rice, dal and flour', 'Probably in your kitchen'];
  const HERO = Object.keys(DISH);

  /* ---------- products ---------- */
  let shelf;
  const load = () => {
    if (!shelf) {
      const from = $('[data-cook-url]')?.dataset.cookUrl || root + 'collections/cooking-ingredients', u = new URL(from, location.origin);
      u.searchParams.set('section_id', 'karthika-cook-data');
      shelf = fetch(u.href).then((r) => (r.ok ? r.text() : '')).then((h) => {
        const e = h && new DOMParser().parseFromString(h, 'text/html').querySelector('[data-k-cook]'), map = {};
        (e ? JSON.parse(e.textContent) : []).forEach((p) => p.k.forEach((k) => { if (!map[k] || (!map[k].a && p.a)) map[k] = p; }));
        return map;
      }).catch(() => ({}));
    }
    return shelf;
  };
  /* the store search, for what has no tag yet. Asked once per ingredient */
  const asked = new Map(), NOT = /pickle|thokku|paste|soap|noodle|chips|murukku|biscuit|juice|drink|shampoo|cream|lotion|sauce|candy|cake|cleaner|maker|cooker|toy|colou?r|essence|flavou?r|masala|powder|mix\b|podi|soup|salted|balm|ayurved|wrap|curry(?! lea)/i;
  const ask = (key) => {
    if (!asked.has(key)) asked.set(key, (async () => {
      const words = ING[key].n.toLowerCase(), r = await fetch(`${root}search/suggest.json?q=${encodeURIComponent(words)}&resources[type]=product&resources[limit]=6`);
      const list = r.ok ? (await r.json()).resources.results.products : [];
      for (const x of list.slice(0, 4)) {
        const y = await fetch(`${root}products/${x.handle}.js`).then((z) => (z.ok ? z.json() : null)).catch(() => null);
        if (!y || (NOT.test(y.title) && !NOT.test(words)) || !words.split(' ').every((w) => new RegExp('\\b' + w.replace(/(es|s)$/, '') + '(es|s)?\\b', 'i').test(y.title))) continue;
        const v = y.variants.find((z) => z.available) || y.variants[0];
        return { v: v.id, p: v.price, a: v.available, t: y.title, s: v.title === 'Default Title' ? '' : v.title, i: y.featured_image ? y.featured_image + (y.featured_image.includes('?') ? '&' : '?') + 'width=160' : '', found: true };
      }
      return null;
    })().catch(() => null));
    return asked.get(key);
  };
  const art = (key, p) => (p && p.i ? `<img src="${esc(p.i)}" alt="" loading="lazy">` : ING[key] ? `<img src="${pic(ING[key].p)}" alt="" loading="lazy">` : `<img src="${pic('groceries')}" alt="">`);
  const amount = (x, serves) => {
    if (!x.n) return '';
    const v = x.n * serves / 4;
    if (v >= 1000 && (x.u === 'g' || x.u === 'ml')) return v / 1000 + (x.u === 'g' ? ' kg' : ' L');
    const w = Math.floor(v), f = v - w, fr = f >= .7 ? '¾' : f >= .4 ? '½' : f >= .2 ? '¼' : '';
    return (v >= 20 ? String(Math.round(v / 5) * 5) : (w || !fr ? String(w) : '') + fr) + (x.u ? ' ' + (v <= 1 ? x.u.replace(/s$/, '') : x.u) : '');
  };
  const WIND = (on) => `<span class="ckv${on}" aria-hidden="true"><svg viewBox="0 0 376 113" preserveAspectRatio="none">${WP.map((d, i) => `<path class="p${i}" d="${d}" pathLength="100"/>`).join('')}</svg></span><span class="ckl${on}" aria-hidden="true"><i></i><i></i><i></i><i></i></span>`;
  const STEAM = '<span class="ckz" aria-hidden="true"><i></i><i></i><i></i></span>';

  /* ---------- the wheel on Home ---------- */
  const wheel = (box) => {
    if (box.dataset.ready) return;
    box.dataset.ready = '1';
    const names = (box.dataset.tabs || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
    const all = TABS.filter((t) => !names.length || names.includes(t.t.toLowerCase())), tabs = all.length ? all : TABS;
    const X = [0, 101, 168, 220], Y = [0, 23, 33, 40], S = [1, .62, .42, .3];
    const w = $('.ckw', box), rail = $('.ckr', box), add = $('.cka', box), name = $('.ckm b', box), meta = $('.ckm small', box);
    let tab = 0, at = 0, off = {}, turns = 0, stop = false, spun = false, last = 0, T = [], downX = null, moved = false, got = {}, dishes = [];
    const L = () => tabs[tab].l, id = () => L()[at];
    $('.ckt', box).innerHTML = tabs.map((t, i) => `<button type="button" aria-pressed="${!i}"><img src="${pic(t.im)}" alt="" width="26" height="26">${esc(t.t)}</button>`).join('');
    const pull = (x, t) => { w.style.setProperty('--dx', x + 'px'); t ? w.style.setProperty('--tr', t) : w.style.removeProperty('--tr'); };
    const place = () => dishes.forEach((b, i) => {
      const n = L().length; let o = i - at; if (o > n / 2) o -= n; if (o < -n / 2) o += n;
      const a = Math.min(3, Math.abs(o)), q = Math.sign(o), set = { x: q * X[a] + 'px', y: Y[a] + 'px', s: S[a], r: o * 38 + 'deg', v: a > 2 ? 0 : 1, z: 5 - a };
      Object.entries(set).forEach(([k, v]) => b.style.setProperty('--' + k, v));
      b.classList.toggle('on', !o); b.tabIndex = o ? -1 : 0; b.dataset.o = o;
      if (a < 4) { const m = b.firstChild; if (!m.src) m.src = m.dataset.src; }
    });
    const rows = () => DISH[id()].it.filter((x) => !x.h && got[x.k] && got[x.k].a);
    const total = () => {
      const on = rows().filter((x) => !off[x.k]);
      add.hidden = !rows().length; add.disabled = !on.length; add.classList.remove('did');
      add.innerHTML = `Add ${on.length}<em>${money(on.reduce((a, x) => a + got[x.k].p, 0))}</em>`;
      return on;
    };
    const paint = () => {
      const d = DISH[id()];
      box.style.setProperty('--ckb', d.c); name.textContent = d.t; meta.textContent = d.m + ' minutes, see the recipe';
      place();
      rail.innerHTML = rows().map((x, i) => `<button class="cki ${turns % 2 ? 'cwa' : 'cwb'}" type="button" role="checkbox" aria-checked="${!off[x.k]}" aria-label="${esc(got[x.k].t)}" data-key="${x.k}" style="--i: ${i}"><i class="ck"></i><span class="th2">${art(x.k, got[x.k])}</span><b>${esc(ING[x.k].n)}</b><small>${money(got[x.k].p)}</small></button>`).join('');
      rail.hidden = !rail.children.length; rail.scrollLeft = 0; total();
    };
    const fill = () => {
      $$('.ckd', w).forEach((b) => b.remove());
      dishes = L().map((k) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'ckd ' + (DISH[k].im[0] === 'f' && DISH[k].im[1] === '_' ? 'ph' : 'cu'); b.setAttribute('aria-label', DISH[k].t); b.style.setProperty('--dc', DISH[k].c); const m = new Image(); m.alt = ''; m.dataset.src = pic(DISH[k].im); m.removeAttribute('src'); b.append(m); return b; });
      w.prepend(...dishes); paint();
    };
    const go = (d) => {
      const n = L().length; at = (at + d + n) % n; off = {}; turns++;
      const windEls = $$('.ckv, .ckl', box);
      windEls.forEach((e) => { e.classList.remove('wa', 'wb'); e.classList.toggle('rv', d < 0); });
      requestAnimationFrame(() => windEls.forEach((e) => e.classList.add(turns % 2 ? 'wa' : 'wb')));
      paint();
    };
    const touch = () => { stop = true; T.forEach(clearTimeout); box.classList.remove('demo'); };
    let inView = false;
    const see = () => {
      if (stop || !inView || calm() || document.hidden || $('.ais', app)) return;
      /* seen for the first time: two calm turns */
      if (!spun) { spun = true; last = Date.now() + 1800; T = [700, 1750].map((ms) => setTimeout(() => { if (!stop) go(1); }, ms)); return; }
      if (Date.now() - last < 4200) return;
      last = Date.now();
      /* a finger shows the swipe, the wheel follows it */
      box.classList.remove('demo');
      requestAnimationFrame(() => box.classList.add('demo'));
      T = [setTimeout(() => { if (!stop) pull(-60, '.5s'); }, 420), setTimeout(() => { if (stop) return; pull(0, ''); go(1); }, 940)];
    };
    let lastX = 0, lastT = 0, vel = 0;
    w.addEventListener('pointerdown', (e) => { touch(); pull(0, ''); downX = e.clientX; lastX = e.clientX; lastT = performance.now(); vel = 0; moved = false; }, { passive: true });
    w.addEventListener('pointermove', (e) => {
      if (downX == null) return;
      const now = performance.now(), dt = Math.max(8, now - lastT);
      vel = (e.clientX - lastX) / dt; lastX = e.clientX; lastT = now;
      const d = e.clientX - downX;
      if (Math.abs(d) > 6) { moved = true; pull(Math.max(-90, Math.min(90, d)), '0s'); }
    }, { passive: true });
    const up = (e) => {
      if (downX == null) return;
      const d = e.clientX - downX, m = moved, v = vel; downX = null; pull(0, '');
      if (!m) return;
      setTimeout(() => { moved = false; }, 60);
      if (e.type === 'pointerup' && (Math.abs(d) > 22 || Math.abs(v) > 0.35)) {
        const dir = Math.abs(d) > 22 ? (d < 0 ? 1 : -1) : (v < 0 ? 1 : -1);
        go(dir);
        if (Math.abs(v) > 0.85) setTimeout(() => go(dir), 220); // cap momentum to at most 2 turns
      }
    };
    ['pointerup', 'pointercancel', 'pointerleave'].forEach((n) => w.addEventListener(n, up, { passive: true }));
    rail.addEventListener('pointerdown', touch); $('.askb', box)?.addEventListener('pointerdown', touch);
    box.addEventListener('keydown', (e) => { if (e.target.closest('.ckw') && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); touch(); go(e.key === 'ArrowRight' ? 1 : -1); $('.ckd.on', w).focus({ preventScroll: true }); } });
    box.addEventListener('click', async (e) => {
      const t = e.target.closest('.ckt button'), d = e.target.closest('.ckd'), i = e.target.closest('.cki');
      if (t) { touch(); tab = [...t.parentNode.children].indexOf(t); at = 0; off = {}; [...t.parentNode.children].forEach((b) => b.setAttribute('aria-pressed', b === t)); return fill(); }
      if (d) { if (moved) return; touch(); const o = +d.dataset.o; return o ? go(o) : open(DISH[id()].t + ' for 4'); }
      if (e.target.closest('.ckm')) { touch(); return open(DISH[id()].t + ' for 4'); }
      if (i) { touch(); off[i.dataset.key] = !off[i.dataset.key]; i.setAttribute('aria-checked', !off[i.dataset.key]); return total(); }
      if (e.target.closest('.cka')) {
        touch(); const on = total(); if (!on.length || add.dataset.busy) return;
        add.dataset.busy = '1'; K.pour($$('.cki[aria-checked=true] .th2', box));
        try { await K.addMany(on.map((x) => ({ id: got[x.k].v }))); add.classList.add('did'); add.innerHTML = `Added<em>${on.length} items</em>`; } catch (x) { K.say(x.message, true); }
        delete add.dataset.busy;
      }
    });
    fill(); load().then((m) => { got = m; paint(); });
    if (window.IntersectionObserver) {
      new IntersectionObserver((entries) => { inView = !!entries[entries.length - 1]?.isIntersecting; if (inView) see(); }, { threshold: 0.35 }).observe(box);
    } else { inView = true; }
    if (K.sched) K.sched.addWhile(see, 500, () => box.isConnected);
  };

  /* ---------- the recipe page ---------- */
  let run = 0;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const close = () => { run++; $('.ais', app)?.remove(); document.documentElement.style.overflow = ''; };
  const find = (text) => {
    const low = text.toLowerCase(), bare = low.replace(/ for \d+.*/, '').trim();
    return HERO.find((k) => DISH[k].t.toLowerCase() === bare) || HERO.find((k) => new RegExp(DISH[k].w).test(low));
  };
  const hero = (im, title, extra, photo) => `<div class="akh"><div class="akd ${photo || /^f_/.test(im) ? 'ph' : 'cu'}"><span class="akw">${WIND(' wa')}</span><span class="akfs"></span><img class="aki" src="${photo ? esc(photo) : pic(im)}" alt="">${STEAM}</div><h3>${esc(title)}</h3><p class="akx"></p><div class="aks">${extra}</div></div>`;
  const more = (l, cls) => `<div class="mor2 ${cls}">${l.map((k) => `<button type="button" data-k-dish="${esc(DISH[k].t)} for 4"><img class="${/^f_/.test(DISH[k].im) ? 'ph' : 'cu'}" src="${pic(DISH[k].im)}" alt="" loading="lazy"><span>${esc(DISH[k].t)}</span></button>`).join('')}</div>`;
  const SPARK = '<i class="akm" aria-hidden="true"><span class="ic">&#xe6a2;</span></i>';

  const open = async (text, photo, form) => {
    text = String(text || '').trim();
    if (!text) return;
    const url = form && form.dataset && form.dataset.dishUrl;
    if (photo && !url) { K.say('Type the name of the dish to get its items'); return; }
    close();
    const my = ++run, live = () => my === run, key = url && photo ? null : find(text), d = key && DISH[key], shot = photo ? URL.createObjectURL(photo) : '';
    const box = document.createElement('div');
    box.className = 'ais'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'AI Research'); box.style.setProperty('--ckb', d ? d.c : '#dff0d5');
    box.append(me.content.cloneNode(true));
    const chat = $('.chat', box);
    app.append(box); document.documentElement.style.overflow = 'hidden'; K.count();
    $('.gb', box).focus({ preventScroll: true });
    if (!d) return other(text, photo, form, shot, box, chat, live);

    /* 1. every ingredient is looked up, lands in the bowl and on its card */
    chat.innerHTML = hero(d.im, d.t, '<div class="akb"><i style="width: 0"></i></div><div class="akc2"><span></span><button type="button">Show all now</button></div>', shot)
      + `<div class="akg4">${d.it.map((x) => `<div class="akq"><span class="akp2">${art(x.k)}</span><b>${esc(ING[x.k].n)}</b><small></small><i class="ck"></i></div>`).join('')}</div>`;
    $('.akd', chat).classList.add('busy');
    let quick = calm();
    $('.akc2 button', chat).addEventListener('click', () => { quick = true; });
    const now = $('.akx', chat), bar = $('.akb i', chat), num = $('.akc2 span', chat), cards = $$('.akq', chat), sky = $('.akfs', chat), have = await load(), got = [];
    if (!live()) return;
    d.it.forEach((x) => { if (!have[x.k]) ask(x.k); });
    if (!quick) await wait(300);
    for (let i = 0; i < d.it.length; i++) {
      const x = d.it[i];
      cards[i].classList.add('nx'); now.textContent = 'Checking ' + ING[x.k].n.toLowerCase();
      const p = have[x.k] || await ask(x.k);
      if (!live()) return;
      got[i] = p;
      if (!quick) {
        const a = (-240 + (i * 67) % 300) * Math.PI / 180, f = document.createElement('span');
        f.className = 'akf'; f.style.setProperty('--fx', Math.round(Math.cos(a) * 138) + 'px'); f.style.setProperty('--fy', Math.round(Math.sin(a) * 54 - 4) + 'px'); f.innerHTML = art(x.k, p); sky.append(f);
        setTimeout(() => f.remove(), 1200);
        await wait(250); if (!live()) return;
      }
      cards[i].classList.remove('nx'); cards[i].classList.add('in');
      if (p) { $('.akp2', cards[i]).innerHTML = art(x.k, p); $('small', cards[i]).textContent = money(p.p); } else { $('small', cards[i]).textContent = 'not here'; $('.ck', cards[i]).remove(); }
      num.textContent = `${got.filter(Boolean).length} of ${d.it.length} found`; bar.style.width = Math.round(100 * (i + 1) / d.it.length) + '%';
    }
    now.textContent = 'Adding it up';
    if (!quick) await wait(700);
    if (!live()) return;

    /* 2. the list */
    let serves = 4; const m = text.match(/for (\d+)/); if (m) serves = [2, 4, 6, 8].reduce((a, b) => (Math.abs(b - m[1]) < Math.abs(a - m[1]) ? b : a), 4);
    const items = d.it.map((x, i) => ({ ...x, p: got[i], name: got[i] && got[i].found ? got[i].t : ING[x.k].n, on: !x.h && !!(got[i] && got[i].a) }));
    const gone = items.filter((x) => !x.p || !x.p.a).length, home = items.filter((x) => x.h).length;
    $('.akd', chat).classList.remove('busy'); now.textContent = `${d.m} minutes, ${items.length} things`;
    $('.aks', chat).innerHTML = `<div class="srv"><span>For</span>${[2, 4, 6, 8].map((n) => `<button type="button" data-n="${n}" aria-pressed="${n === serves}">${n}</button>`).join('')}<span>people</span></div>`;
    $('.akg4', chat).remove();
    const ytHtml = () => { const w = $('[data-k-wheel]'); if (!w || !w.dataset.yt1) return ''; const ch = esc(w.dataset.ytChannel || 'https://www.youtube.com/@karthikaenterprises'); const vids = [['Karthika Supermarket Dates', w.dataset.yt1, 'big'], ['Karthika Ad', w.dataset.yt2, ''], ['Onam wishes', w.dataset.yt3, ''], ['Karthika ad 01', w.dataset.yt4, '']]; return `<section class="yts" aria-label="Karthika on YouTube"><div class="yth"><span class="yti"><span class="ic" aria-hidden="true">&#xe4fc;</span></span><h2>Karthika on <b>YouTube</b></h2></div><div class="rl">${vids.map(([t, src, cls]) => `<a class="ytc ${cls}" href="${ch}" target="_blank" rel="noopener"><span class="ytp"><img src="${esc(src)}" alt="${esc(t)}" width="250" height="141" loading="lazy"><em aria-hidden="true"></em></span><b>${esc(t)}</b></a>`).join('')}</div><a class="ytm" href="${ch}" target="_blank" rel="noopener">More on YouTube<i><span class="ic" aria-hidden="true">&#xe06c;</span></i></a></section>`; };
    const mixHtml = `<div class="mxb" data-k-mxb><div class="mxs" role="group" aria-label="How do you want to cook?"><i></i><button type="button" aria-pressed="true" data-k-mx="mix">Ready mix</button><button type="button" aria-pressed="false" data-k-mx="scratch">From scratch</button></div><div class="mxr"><span class="mxp"><span class="mxk"><img src="${art('q_spices').match(/src="([^"]+)"/)?.[1] || ''}" alt=""></span></span><span class="mxt"><b>Use a ready curry mix</b><small>Third-party curry mix brand, or switch to From scratch for individual spices.</small></span></div></div>`;
    chat.insertAdjacentHTML('beforeend', `${mixHtml}<div class="kb">${SPARK}<p>${gone ? `${items.length - gone} of ${items.length} are on our shelves today.` : `All ${items.length} are on our shelves.`}${home ? ` I left ${home} unticked, most kitchens have them.` : ''}</p></div>${GROUPS.map((h, g) => { const l = items.filter((x) => x.g === g); return l.length ? `<h4>${h}</h4><div class="akg${g === 4 ? ' kn' : ''}">${l.map((x) => tile(x, items.indexOf(x))).join('')}</div>` : ''; }).join('')}<h4>How to cook it</h4><ol class="stp2">${d.st.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>${ytHtml()}<h4>Cook something else</h4>${more(POP.filter((k) => k !== key).slice(0, 8), '')}`);
    chat.scrollTo(0, 0);
    list(box, chat, items, () => serves, (n) => { serves = n; }, d.t, d.im);
  };

  const ytBlock = () => { const w = $('[data-k-wheel]'); if (!w || !w.dataset.yt1) return ''; const ch = esc(w.dataset.ytChannel || 'https://www.youtube.com/@karthikaenterprises'); const vids = [['Karthika Supermarket Dates', w.dataset.yt1, 'big'], ['Karthika Ad', w.dataset.yt2, ''], ['Onam wishes', w.dataset.yt3, ''], ['Karthika ad 01', w.dataset.yt4, '']]; return `<section class="yts" aria-label="Karthika on YouTube"><div class="yth"><span class="yti"><span class="ic" aria-hidden="true">&#xe4fc;</span></span><h2>Karthika on <b>YouTube</b></h2></div><div class="rl">${vids.map(([t, src, cls]) => `<a class="ytc ${cls}" href="${ch}" target="_blank" rel="noopener"><span class="ytp"><img src="${esc(src)}" alt="${esc(t)}" width="250" height="141" loading="lazy"><em aria-hidden="true"></em></span><b>${esc(t)}</b></a>`).join('')}</div><a class="ytm" href="${ch}" target="_blank" rel="noopener">More on YouTube<i><span class="ic" aria-hidden="true">&#xe06c;</span></i></a></section>`; };

  const openCheckModal = (dishTitle, items, packs, onDone) => {
    let sheet = document.getElementById('k-ais-check');
    if (sheet) sheet.remove();
    const rows = items.map((x, idx) => ({
      idx,
      ing: x.name || (x.p && x.p.t) || 'Item',
      title: (x.p && x.p.t) || x.name || 'Item',
      variantId: x.p && x.p.v ? x.p.v : null,
      price: x.p ? x.p.p : 0,
      image: (x.p && x.p.i) || '',
      available: !!(x.p && x.p.a),
      qty: x.on && x.p && x.p.a ? packs(x) : 0,
      size: (x.p && x.p.s) || '',
    }));
    let replacingIdx = -1;
    sheet = document.createElement('div');
    sheet.id = 'k-ais-check';
    sheet.className = 'k vfo';
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-label', 'Check your list');
    sheet.innerHTML = `<button class="vfb" type="button" aria-label="Close" data-vf-x></button><div class="vfx"><header style="padding-left:20px"><div><h2>Check your list</h2><p>${esc(dishTitle || 'Your recipe')}, picked by AI</p></div><button class="vfc" type="button" aria-label="Close" data-vf-x><span class="ic" aria-hidden="true">&#xe4f6;</span></button></header><form class="vfz" data-vf-f><span class="ic" aria-hidden="true">&#xe30c;</span><input type="text" enterkeyhint="search" autocomplete="off" aria-label="Search the whole store" placeholder="Add anything from the store…" data-vf-q><button type="button" aria-label="Clear" data-vf-clr hidden><span class="ic" aria-hidden="true">&#xe4f6;</span></button></form><div class="vfl"><div data-vf-sr hidden></div><div data-vf-ul></div><p class="vfa">AI can make mistakes. If you have an allergy, read the pack.</p></div><div class="abar gl dkg"><span class="tx"><b data-vf-tot>$0.00</b><span data-vf-cnt>0 items</span></span><button type="button" data-vf-go>Looks right, add</button></div></div>`;
    (app || document.body).appendChild(sheet);

    const closeSheet = () => { sheet.remove(); };
    $$('[data-vf-x]', sheet).forEach((b) => b.addEventListener('click', closeSheet));

    const draw = () => {
      const ul = $('[data-vf-ul]', sheet);
      ul.innerHTML = '<ul>' + rows.map((r, i) => `<li class="vfr${r.qty === 0 ? ' no' : ''}" style="--i:${i}"><span class="vfi">${r.image ? `<img src="${esc(r.image)}" alt="" width="52" height="52">` : ''}<i class="ck"></i></span><span class="vfn"><b>${esc(r.ing)}</b><small>${esc(r.title)}${r.size ? ', ' + esc(r.size) : ''}</small>${r.available ? '' : '<em>Sold out</em>'}<button class="vfw" type="button" data-vf-chg="${i}">Change</button></span><span class="vfq"><strong>${r.price ? money(r.price * Math.max(1, r.qty)) : '—'}</strong><span class="vfs"><button type="button" aria-label="One less" data-vf-sub="${i}"><span class="ic" aria-hidden="true">&#xe32a;</span></button><b>${r.qty}</b><button type="button" aria-label="One more" data-vf-add="${i}"><span class="ic" aria-hidden="true">&#xe3d4;</span></button></span></span></li>`).join('') + '</ul>';
      let tot = 0, cnt = 0;
      rows.forEach((r) => { if (r.qty > 0 && r.variantId && r.available) { tot += r.price * r.qty; cnt += r.qty; } });
      $('[data-vf-tot]', sheet).textContent = money(tot);
      $('[data-vf-cnt]', sheet).textContent = cnt === 1 ? '1 item' : `${cnt} items`;
      $('[data-vf-go]', sheet).disabled = cnt === 0;
      $$('[data-vf-sub]', ul).forEach((b) => b.addEventListener('click', () => { const i = +b.dataset.vfSub; rows[i].qty = Math.max(0, rows[i].qty - 1); draw(); }));
      $$('[data-vf-add]', ul).forEach((b) => b.addEventListener('click', () => { const i = +b.dataset.vfAdd; rows[i].qty++; draw(); }));
      $$('[data-vf-chg]', ul).forEach((b) => b.addEventListener('click', () => { replacingIdx = +b.dataset.vfChg; const inp = $('[data-vf-q]', sheet); inp.value = rows[replacingIdx].ing; inp.focus(); inp.dispatchEvent(new Event('input')); }));
    };

    const qInput = $('[data-vf-q]', sheet), qClr = $('[data-vf-clr]', sheet), sr = $('[data-vf-sr]', sheet), ulWrap = $('[data-vf-ul]', sheet);
    let qTimer = null;
    const doSearch = async (val) => {
      const term = (val || '').trim();
      qClr.hidden = !term;
      if (!term) { sr.hidden = true; sr.innerHTML = ''; ulWrap.hidden = false; replacingIdx = -1; return; }
      ulWrap.hidden = true; sr.hidden = false; sr.innerHTML = '<h3>Searching store…</h3>';
      try {
        const res = await fetch(`/search/suggest.json?q=${encodeURIComponent(term)}&resources[type]=product&resources[limit]=6`, { headers: { Accept: 'application/json' } });
        const data = await res.json();
        const hits = (data && data.resources && data.resources.results && data.resources.results.products) || [];
        if (!hits.length) {
          sr.innerHTML = `<div class="vzn"><b>We couldn't find "${esc(term)}"</b><button type="button" data-vf-ask>Ask the store to get it</button><form class="k-ask-form" action="/contact#contact_form" method="post" accept-charset="UTF-8" hidden data-vf-af><input type="hidden" name="form_type" value="contact"><input type="hidden" name="utf8" value="✓"><input type="email" name="contact[email]" placeholder="Your email" required inputmode="email"><textarea name="contact[body]" rows="2" required>Please check if you have: ${esc(term)}</textarea><button type="submit">Send request</button></form></div>`;
          $('[data-vf-ask]', sr).addEventListener('click', (ev) => { ev.currentTarget.hidden = true; $('[data-vf-af]', sr).hidden = false; });
          return;
        }
        sr.innerHTML = `<h3>${replacingIdx >= 0 ? 'Choose a replacement' : 'From the store'}</h3><ul>` + hits.map((h, i) => `<li class="vzl" style="--i:${i}"><span class="vfi">${h.image ? `<img src="${esc(h.image)}" alt="" width="44" height="44">` : ''}</span><span class="vfn"><b>${esc(h.title)}</b><small>${money(Math.round(parseFloat(h.price || '0') * 100))}</small></span><button type="button" data-vf-p="${i}">${replacingIdx >= 0 ? 'Use this' : 'Add'}</button></li>`).join('') + '</ul>';
        $$('[data-vf-p]', sr).forEach((b) => b.addEventListener('click', async () => {
          const h = hits[+b.dataset.vfP]; if (!h) return;
          b.disabled = true; b.textContent = '…';
          const pj = await fetch(h.url.split('?')[0] + '.js').then((r) => r.json()).catch(() => null);
          const v = pj && (pj.variants.find((x) => x.available) || pj.variants[0]);
          const obj = { ing: h.title, title: h.title, variantId: v ? v.id : null, price: v ? v.price : Math.round(parseFloat(h.price || '0') * 100), image: h.image || '', available: v ? v.available : h.available !== false, qty: 1, size: '' };
          if (replacingIdx >= 0 && rows[replacingIdx]) rows[replacingIdx] = obj; else rows.push(obj);
          replacingIdx = -1; qInput.value = ''; qClr.hidden = true; sr.hidden = true; ulWrap.hidden = false; draw();
        }));
      } catch { sr.innerHTML = '<h3>Search unavailable</h3>'; }
    };
    qInput.addEventListener('input', () => { clearTimeout(qTimer); qTimer = setTimeout(() => doSearch(qInput.value), 220); });
    $('[data-vf-f]', sheet).addEventListener('submit', (e) => { e.preventDefault(); doSearch(qInput.value); });
    qClr.addEventListener('click', () => { qInput.value = ''; doSearch(''); });

    $('[data-vf-go]', sheet).addEventListener('click', async (ev) => {
      const goBtn = ev.currentTarget;
      const sum = new Map();
      rows.forEach((r) => { if (r.qty > 0 && r.variantId && r.available) sum.set(r.variantId, (sum.get(r.variantId) || 0) + r.qty); });
      if (!sum.size) return;
      goBtn.disabled = true; goBtn.textContent = 'Adding…';
      try {
        await K.addMany([...sum].map(([id, n]) => ({ id, n })));
        sheet.classList.add('dn');
        if (onDone) onDone();
        setTimeout(closeSheet, calm() ? 0 : 420);
      } catch (e) { goBtn.disabled = false; goBtn.textContent = 'Looks right, add'; K.say(e.message, true); }
    });
    draw();
  };

  const tile = (x, i) => `<button class="akt" type="button" role="checkbox" aria-checked="${x.on}" aria-label="${esc(x.p ? x.p.t : x.name)}" data-i="${i}" style="--i: ${i}"${x.p && x.p.a ? '' : ' aria-disabled="true"'}><i class="ck"></i><span class="akp2">${art(x.k, x.p)}</span><b>${esc(x.name)}</b><em></em><span class="akr"><strong>${x.p ? money(x.p.p) : ''}</strong><small></small></span></button>`;
  const list = (box, chat, items, serves, setServes, dishTitle) => {
    const packs = (x) => (x.f && serves() > 4 ? 2 : 1);
    box.insertAdjacentHTML('beforeend', '<div class="abar gl dkg"><span class="tx"><b></b><span></span></span><button type="button"></button></div>');
    const bar = $('.abar', box), btn = $('button', bar); let added = false;
    const paint = () => {
      $$('.akt', chat).forEach((b) => {
        const x = items[+b.dataset.i], n = packs(x);
        b.setAttribute('aria-checked', x.on); $('em', b).textContent = x.n ? amount(x, serves()) : '';
        $('strong', b).textContent = x.p ? money(x.p.p * n) : ''; $('small', b).textContent = !x.p ? 'not in the store' : !x.p.a ? 'sold out' : (n > 1 ? n + ' x ' : '') + (x.p.s || (n > 1 ? '1' : ''));
      });
      const can = items.filter((x) => x.p && x.p.a), on = can.filter((x) => x.on);
      $('b', bar).textContent = money(on.reduce((a, x) => a + x.p.p * packs(x), 0)); $('.tx span', bar).textContent = added ? 'Added to cart' : on.length + ' selected';
      btn.disabled = !on.length; btn.textContent = added ? 'View cart' : on.length === 1 ? 'Check 1 item' : `Check ${on.length} items`;
    };
    chat.addEventListener('click', (e) => {
      const mx = e.target.closest('[data-k-mx]');
      if (mx) {
        const mxb = mx.closest('.mxb'), isScratch = mx.dataset.kMx === 'scratch';
        mxb.classList.toggle('sc', isScratch);
        $$('[data-k-mx]', mxb).forEach((b) => b.setAttribute('aria-pressed', b === mx ? 'true' : 'false'));
        const bEl = $('.mxt b', mxb), sEl = $('.mxt small', mxb);
        if (bEl) bEl.textContent = isScratch ? 'From scratch' : 'Use a ready curry mix';
        if (sEl) sEl.textContent = isScratch ? 'All individual spices and powders included below.' : 'Third-party curry mix brand, or switch to From scratch for individual spices.';
        return;
      }
      const t = e.target.closest('.akt'), s = e.target.closest('.srv button');
      if (t) { const x = items[+t.dataset.i]; if (!x.p || !x.p.a) return; x.on = !x.on; added = false; paint(); }
      if (s) { setServes(+s.dataset.n); $$('.srv button', chat).forEach((b) => b.setAttribute('aria-pressed', b === s)); added = false; paint(); }
    });
    btn.addEventListener('click', () => {
      if (added) { location.href = root + 'cart'; return; }
      const on = items.filter((x) => x.on && x.p && x.p.a);
      if (!on.length) return;
      openCheckModal(dishTitle || 'Your recipe', items, packs, () => { added = true; paint(); });
    });
    paint();
  };

  /* a dish without a recipe here: the AI service, the saved dishes, then the store search */
  const other = async (text, photo, form, shot, box, chat, live) => {
    chat.innerHTML = hero('pot', text, '<div class="akb"><i style="width: 35%"></i></div>', shot) + `<div class="akg4">${'<div class="akq"></div>'.repeat(12)}</div>`;
    $('.akd', chat).classList.add('busy'); $('.akx', chat).textContent = 'Looking on our shelves'; $('.akq', chat).classList.add('nx');
    let out = null;
    try { [out] = await Promise.all([K.findDish(text, photo, form || document.body), wait(calm() ? 0 : 900)]); } catch { /* shown as nothing found */ }
    if (!live()) return;
    const groups = ((out && out.groups) || []).filter((g) => g.items.length);
    if (!groups.length) {
      box.style.setProperty('--ckb', 'var(--page)');
      chat.innerHTML = `<div class="me">${esc(text)}</div><div class="kb">${SPARK}<p>I don’t have a recipe for that yet. Here are the dishes I know.</p></div>${more(HERO, 'dsh')}${ytBlock()}`;
      return;
    }
    const items = []; let html = '';
    groups.forEach((g) => { html += `<h4>${esc(g.title)}</h4><div class="akg">${g.items.map((p) => { const x = { k: '', name: p.title, g: 0, on: p.available, p: { v: p.variant, p: p.price, a: p.available, t: p.title, s: p.size, i: p.image } }; items.push(x); return tile(x, items.length - 1); }).join('')}</div>`; });
    chat.innerHTML = hero('pot', (out && out.title) || text, '', shot) + `<div class="kb">${SPARK}<p>I found ${items.length} items for this in the store. Untick what you don’t need.</p></div>${html}<h4>Cook something else</h4>${more(POP.slice(0, 8), '')}${ytBlock()}`;
    $('.akx', chat).textContent = items.length + (items.length === 1 ? ' item' : ' items');
    list(box, chat, items, () => 4, () => {}, (out && out.title) || text);
  };

  K.kitchen = { open, close, wheel, load };
  const boot = (r = document) => $$('.cook2[data-k-wheel]', r).forEach(wheel);
  boot(); document.addEventListener('shopify:section:load', (e) => boot(e.target));
})();
