/* 森林神射手：完整預快取離線 Service Worker（由 vite build 自動產生，請勿手動修改） */
const CACHE_NAME = 'forest-archery-offline-28bd24b275';
const PRECACHE_URLS = [
  "./",
  "./apple-touch-icon.png",
  "./assets/ambient/amb_bird_fly_sheet.webp",
  "./assets/ambient/amb_bunny_scurry_sheet.webp",
  "./assets/ambient/amb_butterfly_sheet.webp",
  "./assets/ambient/amb_cave_bat_sheet.webp",
  "./assets/ambient/amb_cave_crystal_shimmer_sheet.webp",
  "./assets/ambient/amb_cave_spore.webp",
  "./assets/ambient/amb_falling_leaf_sheet.webp",
  "./assets/ambient/amb_forest_canopy_left.webp",
  "./assets/ambient/amb_forest_canopy_right.webp",
  "./assets/ambient/amb_ruin_rune_glow_sheet.webp",
  "./assets/ambient/amb_ruin_vine.webp",
  "./assets/animations/ally_squirrel_attack_sheet.webp",
  "./assets/animations/boss_crab_walk_sheet.webp",
  "./assets/animations/boss_storm_walk_sheet.webp",
  "./assets/animations/boss_treant_walk_sheet.webp",
  "./assets/animations/costumes/costume_stage_flame.webp",
  "./assets/animations/costumes/costume_stage_frost.webp",
  "./assets/animations/costumes/costume_stage_ranger.webp",
  "./assets/animations/costumes/costume_thumb_flame.webp",
  "./assets/animations/costumes/costume_thumb_frost.webp",
  "./assets/animations/costumes/costume_thumb_ranger.webp",
  "./assets/animations/costumes/trail_flame.webp",
  "./assets/animations/costumes/trail_frost.webp",
  "./assets/animations/costumes/trail_ranger.webp",
  "./assets/animations/costumes/vfx_hit_flame_sheet.webp",
  "./assets/animations/costumes/vfx_hit_frost_sheet.webp",
  "./assets/animations/costumes/vfx_hit_ranger_sheet.webp",
  "./assets/animations/monster_acorn_shield_broken_walk_sheet.webp",
  "./assets/animations/monster_acorn_shield_walk_sheet.webp",
  "./assets/animations/monster_imp_walk_sheet.webp",
  "./assets/animations/monster_mole_walk_sheet.webp",
  "./assets/animations/monster_shaman_walk_sheet.webp",
  "./assets/animations/monster_slime_big_walk_sheet.webp",
  "./assets/animations/monster_slime_mini_walk_sheet.webp",
  "./assets/animations/monster_sprout_walk_sheet.webp",
  "./assets/animations/monster_wind_fairy_walk_sheet.webp",
  "./assets/animations/player_bomb_sheet.webp",
  "./assets/animations/player_bomb_sheet_flame.webp",
  "./assets/animations/player_bomb_sheet_frost.webp",
  "./assets/animations/player_bomb_sheet_ranger.webp",
  "./assets/animations/player_draw_sheet.webp",
  "./assets/animations/player_draw_sheet_flame.webp",
  "./assets/animations/player_draw_sheet_frost.webp",
  "./assets/animations/player_draw_sheet_ranger.webp",
  "./assets/animations/player_laser_sheet.webp",
  "./assets/animations/player_laser_sheet_flame.webp",
  "./assets/animations/player_laser_sheet_frost.webp",
  "./assets/animations/player_laser_sheet_ranger.webp",
  "./assets/animations/player_tap_sheet.webp",
  "./assets/animations/player_tap_sheet_flame.webp",
  "./assets/animations/player_tap_sheet_frost.webp",
  "./assets/animations/player_tap_sheet_ranger.webp",
  "./assets/animations/vfx_bomb_explosion_sheet.webp",
  "./assets/animations/vfx_bomb_ring_sheet.webp",
  "./assets/animations/vfx_cyclone_sheet.webp",
  "./assets/animations/vfx_explosion_sheet.webp",
  "./assets/animations/vfx_gold_fireworks_sheet.webp",
  "./assets/animations/vfx_gold_flame_vortex_sheet.webp",
  "./assets/animations/vfx_gold_thunder_frost_sheet.webp",
  "./assets/animations/vfx_laser_nova_sheet.webp",
  "./assets/animations/vfx_seed_warning_sheet.png",
  "./assets/animations/vfx_seed_warning_sheet.webp",
  "./assets/asset-manifest.json",
  "./assets/audio/.gitkeep",
  "./assets/audio/bgm_cave_loop.mp3",
  "./assets/audio/bgm_forest_loop.mp3",
  "./assets/audio/bgm_ruins_loop.mp3",
  "./assets/audio/sfx_arrow_rain.mp3",
  "./assets/audio/sfx_arrow_shoot.mp3",
  "./assets/audio/sfx_beehive_buzz.mp3",
  "./assets/audio/sfx_bow_draw.mp3",
  "./assets/audio/sfx_corpse_pop.mp3",
  "./assets/audio/sfx_crystal_bounce.mp3",
  "./assets/audio/sfx_crystal_orb.mp3",
  "./assets/audio/sfx_fence_hit.mp3",
  "./assets/audio/sfx_ice_shard.mp3",
  "./assets/audio/sfx_lightning_chain.mp3",
  "./assets/audio/sfx_monster_hit.mp3",
  "./assets/audio/sfx_monster_pop.mp3",
  "./assets/audio/sfx_mushroom_boom.mp3",
  "./assets/audio/sfx_perfect_cue.mp3",
  "./assets/audio/sfx_portal_warp.mp3",
  "./assets/audio/sfx_rapid_shot.mp3",
  "./assets/audio/sfx_shield_block.mp3",
  "./assets/audio/sfx_shield_break.mp3",
  "./assets/audio/sfx_slime_split.mp3",
  "./assets/audio/sfx_stage_clear.mp3",
  "./assets/audio/sfx_stage_fail.mp3",
  "./assets/audio/sfx_thief_heal.mp3",
  "./assets/audio/sfx_vine_trap.mp3",
  "./assets/audio/sfx_vortex_pull.mp3",
  "./assets/audio/sfx_wave_upgrade.mp3",
  "./assets/backgrounds/.gitkeep",
  "./assets/backgrounds/bg_forest.webp",
  "./assets/backgrounds/bg_stage2.webp",
  "./assets/backgrounds/bg_stage3.webp",
  "./assets/bg_stage2.webp",
  "./assets/characters/.gitkeep",
  "./assets/characters/ally_squirrel.png",
  "./assets/characters/player_draw.png",
  "./assets/characters/player_tap.png",
  "./assets/index-D1ehQE4W.css",
  "./assets/index-DKw9FbtG.js",
  "./assets/monsters/.gitkeep",
  "./assets/monsters/boss_crab.png",
  "./assets/monsters/boss_storm.png",
  "./assets/monsters/boss_treant.png",
  "./assets/monsters/hazard_beehive.png",
  "./assets/monsters/hazard_crystal_orb.png",
  "./assets/monsters/hazard_cyclone_totem.png",
  "./assets/monsters/hazard_mushroom.png",
  "./assets/monsters/monster_acorn_shield.png",
  "./assets/monsters/monster_acorn_shield_broken.png",
  "./assets/monsters/monster_imp.png",
  "./assets/monsters/monster_mole.png",
  "./assets/monsters/monster_mole_burrow.png",
  "./assets/monsters/monster_shaman.png",
  "./assets/monsters/monster_slime_big.png",
  "./assets/monsters/monster_slime_mini.png",
  "./assets/monsters/monster_sprout.png",
  "./assets/monsters/monster_wind_fairy.png",
  "./assets/monsters/prop_crystal_pillar.png",
  "./assets/monsters/prop_portal_blue.png",
  "./assets/monsters/prop_portal_orange.png",
  "./assets/projectiles/.gitkeep",
  "./assets/projectiles/arrow_draw.png",
  "./assets/projectiles/arrow_draw_flame.webp",
  "./assets/projectiles/arrow_draw_frost.webp",
  "./assets/projectiles/arrow_flame.webp",
  "./assets/projectiles/arrow_frost.webp",
  "./assets/projectiles/arrow_ice.png",
  "./assets/projectiles/arrow_perfect.png",
  "./assets/projectiles/arrow_split.png",
  "./assets/projectiles/arrow_tap.png",
  "./assets/projectiles/arrow_tap_flame.webp",
  "./assets/projectiles/arrow_tap_frost.webp",
  "./assets/projectiles/arrow_wind.png",
  "./assets/projectiles/boss_seed_bomb.png",
  "./assets/projectiles/boss_seed_bomb.webp",
  "./assets/projectiles/proj_bomb.webp",
  "./assets/projectiles/vfx_gold_meteor_arrow.webp",
  "./assets/projectiles/vfx_gold_sky_arrow.webp",
  "./assets/ui/.gitkeep",
  "./assets/ui/ui_badge_blast.webp",
  "./assets/ui/ui_badge_control.webp",
  "./assets/ui/ui_badge_ricochet.webp",
  "./assets/ui/ui_badge_summon.webp",
  "./assets/ui/ui_button.webp",
  "./assets/ui/ui_button_secondary.webp",
  "./assets/ui/ui_card_frame_gold.webp",
  "./assets/ui/ui_card_laser_beam_width.webp",
  "./assets/ui/ui_card_laser_focus_lens.webp",
  "./assets/ui/ui_gold_aura_bg.webp",
  "./assets/ui/ui_icon_bow_bomb.webp",
  "./assets/ui/ui_icon_bow_heavy.webp",
  "./assets/ui/ui_icon_bow_laser.webp",
  "./assets/ui/ui_icon_bow_rapid.webp",
  "./assets/ui/ui_icon_heart.webp",
  "./assets/ui/ui_icon_heart_empty.webp",
  "./assets/ui/ui_mode_pill.webp",
  "./assets/ui/ui_result_panel.webp",
  "./assets/ui/ui_upgrade_card.webp",
  "./assets/ui/ui_wardrobe_arrow_left.webp",
  "./assets/ui/ui_wardrobe_arrow_right.webp",
  "./assets/ui/ui_wardrobe_card.webp",
  "./assets/ui/ui_wardrobe_card_locked.webp",
  "./assets/ui/ui_wardrobe_card_selected.webp",
  "./assets/ui/ui_wardrobe_entry_button.webp",
  "./assets/ui/ui_wardrobe_panel_bg.webp",
  "./assets/ui/ui_wardrobe_stage_bg.webp",
  "./assets/ui/ui_wardrobe_tag_equipped.webp",
  "./assets/vfx/.gitkeep",
  "./assets/vfx/vfx_bee_swarm.png",
  "./assets/vfx/vfx_bomb_sticky.webp",
  "./assets/vfx/vfx_bomb_target.webp",
  "./assets/vfx/vfx_corpse_blast.png",
  "./assets/vfx/vfx_cyclone.png",
  "./assets/vfx/vfx_explosion.png",
  "./assets/vfx/vfx_focus_reticle.webp",
  "./assets/vfx/vfx_focus_reticle_locked.webp",
  "./assets/vfx/vfx_focus_reticle_locked_sheet.webp",
  "./assets/vfx/vfx_focus_reticle_sheet.webp",
  "./assets/vfx/vfx_hit.png",
  "./assets/vfx/vfx_hit_flame.webp",
  "./assets/vfx/vfx_hit_frost.webp",
  "./assets/vfx/vfx_hit_ranger.webp",
  "./assets/vfx/vfx_laser_beam_sheet.webp",
  "./assets/vfx/vfx_laser_charge_sheet.webp",
  "./assets/vfx/vfx_laser_hit_sheet.webp",
  "./assets/vfx/vfx_laser_overheat_sheet.webp",
  "./assets/vfx/vfx_perfect.png",
  "./assets/vfx/vfx_seed_warning.png",
  "./assets/vfx/vfx_seed_warning.webp",
  "./assets/vfx/vfx_shield_break.png",
  "./assets/vfx/vfx_thorn_vines.png",
  "./assets/vfx/vfx_vortex.png",
  "./icon-192.png",
  "./icon-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon.svg",
  "./index.html",
  "./manifest.webmanifest"
];
const BATCH = 8;

async function broadcast(msg) {
  const clients = await self.clients.matchAll({ includeUncontrolled: true });
  for (const c of clients) c.postMessage(msg);
}

async function countCached(cache) {
  let cached = 0;
  for (const url of PRECACHE_URLS) {
    const hit = await cache.match(url, { ignoreSearch: true, ignoreVary: true });
    if (hit) cached++;
  }
  return cached;
}

async function precacheAll() {
  const cache = await caches.open(CACHE_NAME);
  const total = PRECACHE_URLS.length;
  let cached = 0;
  for (let i = 0; i < total; i += BATCH) {
    const slice = PRECACHE_URLS.slice(i, i + BATCH);
    await Promise.all(
      slice.map(async (url) => {
        const res = await fetch(url, { cache: 'reload' });
        if (!res || !res.ok) throw new Error('預快取失敗 ' + url + ' ' + (res && res.status));
        await cache.put(new Request(url), res);
        cached++;
        await broadcast({ type: 'SW_CACHE_PROGRESS', cached, total });
      }),
    );
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      await precacheAll();
      await broadcast({ type: 'SW_CACHE_READY', total: PRECACHE_URLS.length });
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME && k.startsWith('forest-archery-'))
          .map((k) => caches.delete(k)),
      );
      await self.clients.claim();
      const cache = await caches.open(CACHE_NAME);
      const cached = await countCached(cache);
      const total = PRECACHE_URLS.length;
      await broadcast(cached >= total ? { type: 'SW_CACHE_READY', total } : { type: 'SW_CACHE_PROGRESS', cached, total });
    })(),
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'SW_CHECK_STATUS') return;
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await countCached(cache);
      const total = PRECACHE_URLS.length;
      const msg = cached >= total ? { type: 'SW_CACHE_READY', total } : { type: 'SW_CACHE_PROGRESS', cached, total };
      if (event.source && 'postMessage' in event.source) event.source.postMessage(msg);
      else await broadcast(msg);
    })(),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cached = (await caches.match('./index.html', { ignoreVary: true })) || (await caches.match('./', { ignoreVary: true }));
        if (cached) return cached;
        try {
          return await fetch(req);
        } catch (e) {
          return Response.error();
        }
      })(),
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(req, { ignoreSearch: true, ignoreVary: true });
      if (cached) return cached;
      try {
        const res = await fetch(req);
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(req, copy))
            .catch(() => {});
        }
        return res;
      } catch (e) {
        return Response.error();
      }
    })(),
  );
});
