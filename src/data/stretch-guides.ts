// Editorial content for /stretches/[slug]/ pages, written for the website (not from the app).
// Rules: technique and form only. No health claims (nothing about preventing injury or soreness,
// relieving pain or treating anything). `steps` here are only used when the app data has none;
// they follow the app's own coaching cue for that stretch.

export interface StretchGuide {
  summary: string;
  steps?: string[];
  mistakes: string[];
  easier: string;
  // Hand-picked related stretch slugs, shown first in "Related" (for stretches the app gives no
  // body areas, where the automatic match would be weak). The rest is filled automatically.
  related?: string[];
}

export const guides: Record<string, StretchGuide> = {
  '90-90': {
    summary: 'A seated hip stretch with both legs bent at 90 degrees, one in front and one to the side.',
    mistakes: ['Rounding the lower back instead of hinging from the hips.', 'Forcing the back knee down to the floor.'],
    easier: 'Sit on a folded towel or cushion and keep your hands on the floor behind you for support.',
  },
  'arm-against-the-wall': {
    summary: 'A standing chest and front-of-shoulder stretch using a wall.',
    mistakes: ['Placing the arm too high, above shoulder height.', 'Turning the body away too fast instead of easing into it.'],
    easier: 'Rotate your body away only a little and keep the elbow slightly bent.',
  },
  'arm-circles': {
    summary: 'A dynamic warm-up for the shoulders: controlled circles with straight arms.',
    steps: [
      'Stand tall with your feet hip-width apart and lift both arms out to the sides at shoulder height.',
      'Make slow, controlled circles forward.',
      'Halfway through, reverse the direction.',
      'Keep your shoulders relaxed and away from your ears.',
    ],
    mistakes: ['Swinging fast and losing control.', 'Shrugging the shoulders up toward the ears.'],
    easier: 'Make smaller circles, or circle one arm at a time.',
  },
  'arm-cross-body': {
    summary: 'A standing stretch for the back of the shoulder, pulling one arm across the chest.',
    mistakes: ['Pulling on the elbow joint instead of the upper arm.', 'Twisting the torso to follow the arm.'],
    easier: 'Hold the arm lower, closer to the chest, and pull gently.',
  },
  'bow-pose': {
    summary: 'A lying, face-down backbend where you hold your ankles and lift your chest and thighs.',
    mistakes: ['Holding your breath.', 'Letting the knees splay far apart.'],
    easier: 'Try Soft bow pose, or hold one ankle at a time.',
  },
  bridge: {
    summary: 'Lying on your back, you lift your hips to open the front of the hips while the core works.',
    mistakes: ['Pushing the hips so high the lower back arches.', 'Letting the knees fall outward.'],
    easier: 'Lift the hips only a few centimetres and lower slowly.',
  },
  butterfly: {
    summary: 'A seated inner-thigh and hip stretch with the soles of the feet together.',
    mistakes: ['Pressing the knees down with your hands.', 'Rounding the back to get lower.'],
    easier: 'Move your feet further away from your body and sit on a cushion.',
  },
  'camel-pose': {
    summary: 'A kneeling backbend that opens the front of the body, from the thighs to the chest.',
    mistakes: ['Dropping the head back hard.', 'Pushing the hips behind the knees.'],
    easier: 'Keep your hands on your lower back instead of reaching for your heels.',
  },
  'cat-cow-flow': {
    summary: 'A slow, flowing spine movement on all fours, moving with your breath.',
    mistakes: ['Rushing through the movement.', 'Moving only the neck instead of the whole spine.'],
    easier: 'Make the movement smaller and slower.',
  },
  'chest-opener': {
    summary: 'A standing chest stretch with your hands behind your head and elbows pulled back.',
    mistakes: ['Pulling the head forward with your hands.', 'Arching the lower back instead of lifting the chest.'],
    easier: 'Rest your hands on the sides of your head and open the elbows only a little.',
  },
  'chest-opener-arms-wide': {
    summary: 'A standing chest stretch with the arms held wide and the shoulder blades squeezed together.',
    steps: [
      'Stand tall with your feet hip-width apart.',
      'Lift both arms out wide to the sides, palms facing forward.',
      'Squeeze your shoulder blades together and lift your chest.',
      'Hold and breathe steadily.',
    ],
    mistakes: ['Lifting the shoulders toward the ears.', 'Leaning back from the lower back.'],
    easier: 'Lower the arms slightly and bend the elbows.',
  },
  'childs-pose': {
    summary: 'A resting floor stretch: kneeling, sitting back toward the heels and folding forward with the arms extended.',
    mistakes: ['Forcing the hips down to the heels.', 'Tensing the shoulders instead of letting them relax.'],
    easier: 'Put a cushion between your heels and hips, or under your chest.',
  },
  'chin-retractions': {
    related: ['neck-rotation', 'shoulder-rolls', 'chest-opener', 'seated-upper-body-twist', 'arm-cross-body', 'upward-salute'],
    summary: 'A small neck movement: tuck the chin straight back while keeping the eyes level.',
    steps: [
      'Sit or stand tall and look straight ahead.',
      'Gently slide your chin straight back, as if making a double chin.',
      'Keep your eyes level; do not tilt the head up or down.',
      'Hold briefly, then release and repeat.',
    ],
    mistakes: ['Tilting the head down instead of sliding it back.', 'Pushing hard or fast.'],
    easier: 'Do it lying on your back, pressing the back of the head gently into the floor.',
  },
  'cow-face': {
    summary: 'A shoulder stretch with one arm reaching down the back from above and the other from below.',
    mistakes: ['Arching the lower back to make the hands meet.', 'Forcing the hands together.'],
    easier: 'Hold a towel or strap between your hands instead of clasping them.',
  },
  'deep-squat-hold': {
    summary: 'Holding a deep, low squat with your feet flat on the floor.',
    mistakes: ['Lifting the heels.', 'Letting the knees cave inward.'],
    easier: 'Hold onto something stable in front of you, or put a folded towel under your heels.',
  },
  diver: {
    summary: 'A standing stretch where you hinge forward with your arms reaching forward at shoulder height.',
    mistakes: ['Rounding the back.', 'Locking the knees hard.'],
    easier: 'Bend the knees slightly and hinge forward less.',
  },
  'diver-chest-out': {
    summary: 'A standing chest stretch with your hands clasped behind your back and the chest lifted.',
    mistakes: ['Leaning forward instead of lifting the chest.', 'Shrugging the shoulders.'],
    easier: 'Hold a towel behind your back instead of clasping your hands.',
  },
  'door-stretch': {
    summary: 'A chest and front-of-shoulder stretch using a doorway.',
    mistakes: ['Placing the hands above shoulder height.', 'Leaning so far that the lower back arches.'],
    easier: 'Use one arm at a time and take a smaller step forward.',
  },
  'downward-dog': {
    summary: 'An inverted V shape on hands and feet that stretches the back of the legs, back and shoulders.',
    mistakes: ['Rounding the back to get the heels down.', 'Putting all the weight in the hands.'],
    easier: 'Bend your knees generously and keep the heels lifted.',
  },
  'frog-stretch': {
    summary: 'A floor stretch for the inner thighs with the knees wide and the hips sitting back.',
    steps: [
      'Start on all fours on a soft surface.',
      'Slide your knees wide apart, keeping your ankles in line with your knees.',
      'Lower onto your forearms and gently sit your hips back.',
      'Hold and breathe, letting the stretch build gradually.',
    ],
    mistakes: ['Sliding the knees too wide too fast.', 'Letting the lower back sag.'],
    easier: 'Keep the knees closer together and stay on your hands.',
  },
  'front-split': {
    related: ['lizard-pose', 'pigeon-pose', 'reverse-lunge', 'single-leg-fold', 'lying-hamstring-stretch', 'passive-wide-leg-fold'],
    summary: 'A front split: one leg forward and one back, lowering the hips toward the floor as far as is comfortable.',
    steps: [
      'Kneel and step one leg forward, straightening it in front of you.',
      'Slide the back leg back as far as is comfortable, with your hands on the floor or blocks.',
      'Keep your hips facing forward.',
      'Hold and breathe, easing deeper only if it feels comfortable.',
    ],
    mistakes: ['Forcing the hips down.', 'Letting the hips twist open to the side.'],
    easier: 'Put blocks or cushions under your hands and hips, and stay higher.',
  },
  'happy-baby': {
    summary: 'Lying on your back, you hold the outsides of your feet with your knees drawn toward your armpits.',
    steps: [
      'Lie on your back and bring your knees toward your chest.',
      'Hold the outsides of your feet, with your knees wider than your body.',
      'Keep your ankles above your knees.',
      'Hold, rocking gently from side to side if you like.',
    ],
    mistakes: ['Lifting the head and shoulders off the floor.', 'Pulling the knees down hard.'],
    easier: 'Hold your shins or the backs of your thighs instead of your feet.',
  },
  'hero-pose': {
    summary: 'A kneeling stretch for the front of the thighs, sitting between or on the heels.',
    mistakes: ['Letting the feet splay out sideways.', 'Sitting down further than is comfortable for the knees.'],
    easier: 'Sit on a cushion or block placed between your heels.',
  },
  'hip-circles': {
    summary: 'A standing, dynamic warm-up: slow circles with the hips.',
    mistakes: ['Moving the shoulders instead of the hips.', 'Going too fast.'],
    easier: 'Make smaller circles with your hands on your hips.',
  },
  'hip-flexor': {
    summary: 'A kneeling lunge that stretches the front of the hip of the back leg.',
    mistakes: ['Arching the lower back.', 'Letting the front knee go far past the toes.'],
    easier: 'Put a cushion under the back knee and shift forward only a little.',
  },
  'knee-to-chest': {
    summary: 'Lying on your back and hugging your knees toward your chest.',
    mistakes: ['Lifting the head off the floor.', 'Pulling hard on the knees.'],
    easier: 'Hold the backs of your thighs instead of your shins.',
  },
  'kneeling-quad-stretch': {
    summary: 'A kneeling stretch for the front of the thigh, holding the back foot toward the glutes.',
    mistakes: ['Arching the lower back.', 'Pulling the foot in too hard.'],
    easier: 'Hold a strap around the back foot, or skip holding the foot and just shift forward.',
  },
  'kneeling-side-bend': {
    summary: 'A side stretch from a kneeling position, reaching one arm overhead.',
    mistakes: ['Leaning forward instead of straight to the side.', 'Collapsing into the bottom side.'],
    easier: 'Keep both knees down and bend only slightly.',
  },
  'lizard-pose': {
    summary: 'A deep low lunge with both hands inside the front foot.',
    mistakes: ['Letting the back knee carry all the weight on a hard floor.', 'Rounding the back.'],
    easier: 'Put the back knee down on a cushion and keep your hands on blocks.',
  },
  lunge: {
    summary: 'A standing lunge hold that stretches the front of the hip of the back leg.',
    mistakes: ['Letting the front knee cave inward.', 'Leaning the torso far forward.'],
    easier: 'Take a shorter stance and hold onto a chair for balance.',
  },
  'lying-butterfly': {
    summary: 'A butterfly stretch lying on your back, soles of the feet together and knees falling open.',
    mistakes: ['Pushing the knees down.', 'Arching the lower back off the floor.'],
    easier: 'Put cushions under your knees.',
  },
  'lying-hamstring-stretch': {
    summary: 'Lying on your back and raising one straight leg toward the ceiling.',
    steps: [
      'Lie on your back with both legs extended.',
      'Lift one leg toward the ceiling, keeping it as straight as is comfortable.',
      'Hold the back of the thigh or calf, or use a strap around the foot.',
      'Hold, then switch legs.',
    ],
    mistakes: ['Lifting the hips off the floor.', 'Yanking the leg toward you.'],
    easier: 'Bend the knee of the leg on the floor and use a strap around the raised foot.',
  },
  'neck-rotation': {
    related: ['chin-retractions', 'shoulder-rolls', 'chest-opener', 'seated-upper-body-twist', 'arm-cross-body', 'upward-salute'],
    summary: 'A slow, gentle neck movement, turning the head from side to side.',
    mistakes: ['Moving quickly.', 'Pushing past a comfortable range.'],
    easier: 'Turn only partway to each side.',
  },
  'overhead-tricep': {
    summary: 'A standing stretch for the back of the upper arm, with one hand reaching down the back.',
    mistakes: ['Leaning to the side.', 'Pressing hard on the elbow.'],
    easier: 'Hold the elbow with a light touch, or use a towel.',
  },
  'passive-wide-leg-fold': {
    summary: 'A seated stretch with the legs in a wide V, folding forward from the hips.',
    steps: [
      'Sit on the floor with your legs spread wide in a V.',
      'Sit tall, then hinge forward from your hips.',
      'Walk your hands forward as far as is comfortable.',
      'Hold and breathe.',
    ],
    mistakes: ['Rounding the back to reach further.', 'Letting the knees roll inward.'],
    easier: 'Sit on a cushion, bring the legs closer together and keep your hands close to your body.',
  },
  'pelvic-tilt-press': {
    related: ['bridge', 'cat-cow-flow', 'knee-to-chest', 'single-knee-to-chest', 'supine-spinal-twist', 'superman'],
    summary: 'Lying on your back, you flatten the lower back into the floor by tilting the pelvis.',
    steps: [
      'Lie on your back with your knees bent and feet flat on the floor.',
      'Gently flatten your lower back into the floor by tilting your pelvis.',
      'Hold briefly.',
      'Release slowly and repeat.',
    ],
    mistakes: ['Lifting the hips off the floor.', 'Holding your breath.'],
    easier: 'Make the movement smaller.',
  },
  'pigeon-pose': {
    summary: 'A hip stretch with the front leg bent across the body and the back leg extended behind.',
    mistakes: ['Letting the hips tilt to one side.', 'Forcing the front shin parallel to the front of the mat.'],
    easier: 'Put a cushion under the hip of the front leg, or do a figure-four stretch lying on your back.',
  },
  plow: {
    summary: 'Lying on your back and rolling the legs overhead toward the floor behind you.',
    steps: [
      'Lie on your back with your arms by your sides.',
      'Lift your legs and roll your hips up, bringing your feet overhead.',
      'Lower your feet toward the floor behind you only as far as is comfortable.',
      'Hold briefly, then roll down slowly.',
    ],
    mistakes: ['Turning the head while in the pose.', 'Rolling up with momentum.'],
    easier: 'Rest your feet on a chair or wall behind you instead of the floor, or skip this one.',
  },
  'reclining-hero-pose': {
    summary: 'Hero pose taken further, leaning back toward the floor.',
    steps: [
      'Start in hero pose, kneeling and sitting on or between your heels.',
      'Lean back onto your hands, then your forearms.',
      'Lie back fully only if it is comfortable for your knees and back.',
      'Hold and breathe, then come up slowly.',
    ],
    mistakes: ['Letting the knees lift and splay apart.', 'Arching the lower back.'],
    easier: 'Stay on your hands or forearms, or lie back onto stacked cushions.',
  },
  'reverse-lunge': {
    summary: 'Stepping back into a lunge and holding it, with the back knee hovering.',
    steps: [
      'Stand tall, then step one foot back into a lunge.',
      'Lower until the back knee hovers above the floor.',
      'Keep your torso upright and gently push the hips forward.',
      'Hold, then switch sides.',
    ],
    mistakes: ['Letting the front knee cave inward.', 'Leaning far forward.'],
    easier: 'Lower the back knee to a cushion on the floor.',
  },
  'seated-chest': {
    summary: 'A seated stretch for the chest and front of the shoulders.',
    mistakes: ['Shrugging the shoulders.', 'Arching the lower back instead of opening the chest.'],
    easier: 'Lean only slightly and keep your arms relaxed.',
  },
  'seated-forward-fold': {
    summary: 'A seated stretch for the back of the legs, folding forward over straight legs.',
    steps: [
      'Sit with your legs straight out in front of you.',
      'Sit tall, then hinge forward from your hips.',
      'Reach toward your feet without rounding your back.',
      'Hold and breathe.',
    ],
    mistakes: ['Rounding the back to reach the toes.', 'Locking the knees hard.'],
    easier: 'Bend your knees and sit on a cushion.',
  },
  'seated-upper-body-twist': {
    summary: 'A seated twist through the upper back.',
    steps: [
      'Sit tall on the floor or a chair.',
      'Place one hand behind you and the other on the opposite knee.',
      'Turn your chest toward the back hand, starting from the middle of your back.',
      'Hold, then switch sides.',
    ],
    mistakes: ['Twisting only from the neck.', 'Slumping as you turn.'],
    easier: 'Twist less and keep both hands on your knees.',
  },
  'shoulder-rolls': {
    summary: 'A dynamic warm-up: slow backward shoulder rolls.',
    steps: [
      'Stand or sit tall with your arms relaxed.',
      'Lift your shoulders toward your ears.',
      'Roll them back and down in a slow circle.',
      'Repeat, pausing briefly at the back.',
    ],
    mistakes: ['Rushing.', 'Moving the head with the shoulders.'],
    easier: 'Make smaller circles.',
  },
  'side-bend': {
    summary: 'A standing side stretch, reaching one arm overhead and leaning to the opposite side.',
    steps: [
      'Stand with your feet hip-width apart.',
      'Raise one arm overhead.',
      'Lean to the opposite side, making a long line from hip to fingertips.',
      'Hold, then switch sides.',
    ],
    mistakes: ['Leaning forward or back instead of to the side.', 'Pushing the hips far out.'],
    easier: 'Keep your other hand on your hip and lean only slightly.',
  },
  'side-lunge': {
    summary: 'A wide stance, bending one knee with the other leg straight, to stretch the inner thigh.',
    steps: [
      'Stand with your feet wide apart, toes pointing forward.',
      'Bend one knee and shift your hips toward that side.',
      'Keep the other leg straight with the foot flat.',
      'Hold, then switch sides.',
    ],
    mistakes: ['Letting the bent knee cave inward.', 'Lifting the heel of the bent leg.'],
    easier: 'Take a narrower stance and bend the knee less.',
  },
  'side-lying-quad-stretch': {
    summary: 'Lying on your side and drawing the top heel toward your glutes.',
    steps: [
      'Lie on your side with your head resting on your arm.',
      'Bend your top knee and hold the ankle.',
      'Gently draw the heel toward your glutes, keeping the knees together.',
      'Hold, then switch sides.',
    ],
    mistakes: ['Arching the lower back.', 'Letting the top knee drift forward.'],
    easier: 'Loop a strap or towel around the ankle.',
  },
  'single-knee-to-chest': {
    related: ['knee-to-chest', 'pelvic-tilt-press', 'supine-spinal-twist', 'cat-cow-flow', 'bridge', 'childs-pose'],
    summary: 'Lying on your back and hugging one knee toward your chest, with the other leg long.',
    steps: [
      'Lie on your back with both legs extended.',
      'Bring one knee toward your chest and hold it with both hands.',
      'Keep the other leg relaxed on the floor.',
      'Hold, then switch sides.',
    ],
    mistakes: ['Lifting the head.', 'Pulling hard on the knee.'],
    easier: 'Bend the knee of the leg on the floor.',
  },
  'single-leg-fold': {
    summary: 'A seated stretch with one leg extended, folding forward over it.',
    steps: [
      'Sit with one leg straight and the other bent, foot near the inner thigh.',
      'Sit tall and turn your chest toward the straight leg.',
      'Hinge forward from your hips.',
      'Hold, then switch sides.',
    ],
    mistakes: ['Rounding the back.', 'Locking the knee of the straight leg.'],
    easier: 'Bend the straight leg slightly and sit on a cushion.',
  },
  'single-leg-deadlift-stretch': {
    summary: 'Hinging forward on one leg while the other leg lifts behind you.',
    steps: [
      'Stand on one leg with a soft knee.',
      'Hinge forward from the hips as the other leg lifts behind you.',
      'Keep your back flat and hips level.',
      'Hold, then switch sides.',
    ],
    mistakes: ['Rounding the back.', 'Opening the hip of the lifted leg.'],
    easier: 'Keep the back toes on the floor, or hold a wall or chair.',
  },
  'sleeper-stretch': {
    summary: 'A side-lying stretch for the back of the shoulder.',
    steps: [
      'Lie on your side with the bottom arm in front of you, elbow bent at 90 degrees at shoulder height.',
      'With the top hand, gently press the bottom forearm toward the floor.',
      'Stop at a comfortable stretch.',
      'Hold, then switch sides.',
    ],
    mistakes: ['Pressing hard.', 'Rolling onto your back.'],
    easier: 'Press with very light pressure, or skip pressing and just hold the position.',
  },
  'soft-bow-pose': {
    summary: 'A gentler bow pose, lying face down and drawing the heels toward you.',
    steps: [
      'Lie face down with your arms along your sides.',
      'Bend both knees and hold your feet or ankles.',
      'Gently draw your heels toward your glutes, keeping your hips on the floor.',
      'Hold and breathe.',
    ],
    mistakes: ['Lifting the chest high, which turns it into a full bow pose.', 'Holding your breath.'],
    easier: 'Hold one foot at a time.',
  },
  'standing-hamstrings': {
    summary: 'A standing stretch for the back of the legs, hinging forward from the hips.',
    steps: [
      'Stand tall with your feet hip-width apart.',
      'Hinge forward from your hips with a flat back.',
      'Reach toward the floor or your shins.',
      'Hold and breathe.',
    ],
    mistakes: ['Rounding the back.', 'Bouncing.'],
    easier: 'Bend your knees and rest your hands on your thighs.',
  },
  'standing-hip-flexor': {
    related: ['lunge', 'reverse-lunge'],
    summary: 'A tall lunge that stretches the front of the hip of the back leg.',
    steps: [
      'Step into a tall lunge with your torso upright.',
      'Squeeze the glute of the back leg.',
      'Gently push your hips forward.',
      'Hold, then switch sides.',
    ],
    mistakes: ['Arching the lower back.', 'Taking too long a stride.'],
    easier: 'Take a shorter stride and hold a wall for balance.',
  },
  'standing-quad-stretch': {
    summary: 'A standing stretch for the front of the thigh, holding one heel toward the glutes.',
    steps: [
      'Stand tall and hold a wall or chair for balance.',
      'Bend one knee and hold the ankle behind you.',
      'Gently draw the heel toward your glutes, keeping the knees together.',
      'Hold, then switch sides.',
    ],
    mistakes: ['Arching the lower back.', 'Letting the knee drift forward or out.'],
    easier: 'Loop a towel around your ankle.',
  },
  'straight-legs-against-the-wall': {
    summary: 'Lying on your back with your legs straight up a wall.',
    steps: [
      'Sit sideways next to a wall, then lie back and swing your legs up the wall.',
      'Move your hips as close to the wall as is comfortable.',
      'Keep your legs straight but relaxed.',
      'Rest your arms by your sides and breathe.',
    ],
    mistakes: ['Forcing the hips right against the wall.', 'Locking the knees.'],
    easier: 'Move your hips further from the wall and bend the knees slightly.',
  },
  superman: {
    summary: 'Lying face down and lifting your arms, chest and legs off the floor.',
    steps: [
      'Lie face down with your arms extended forward.',
      'Lift your arms, chest and legs off the floor at the same time.',
      'Keep your neck long, looking at the floor.',
      'Hold briefly at the top, then lower slowly.',
    ],
    mistakes: ['Cranking the neck up.', 'Lifting with a jerk.'],
    easier: 'Lift only your arms, or only your legs.',
  },
  'supine-spinal-twist': {
    summary: 'Lying on your back and lowering your bent knees to one side for a gentle twist.',
    steps: [
      'Lie on your back with your knees bent and arms out wide.',
      'Lower both knees to one side.',
      'Keep both shoulders on the floor.',
      'Hold, then switch sides.',
    ],
    mistakes: ['Letting the opposite shoulder lift off the floor.', 'Forcing the knees down.'],
    easier: 'Put a cushion under your knees.',
  },
  thunderbolt: {
    summary: 'Kneeling and sitting back on your heels with your knees together.',
    steps: [
      'Kneel with your knees together and the tops of your feet on the floor.',
      'Sit back onto your heels.',
      'Sit tall with your hands on your thighs.',
      'Hold and breathe.',
    ],
    mistakes: ['Slumping.', 'Sitting down further than is comfortable for the knees.'],
    easier: 'Put a cushion between your heels and glutes.',
  },
  'toe-touch': {
    summary: 'A standing forward fold, letting the arms hang toward the floor.',
    mistakes: ['Bouncing to reach further.', 'Locking the knees.'],
    easier: 'Bend your knees generously and rest your hands on your shins.',
  },
  'upward-dog': {
    summary: 'A face-down backbend, pressing through the hands to lift the chest.',
    mistakes: ['Shrugging the shoulders up toward the ears.', 'Pushing the lower back into a sharp arch.'],
    easier: 'Try a low cobra: keep your forearms or hands close to the body and lift the chest only a little.',
  },
  'upward-salute': {
    summary: 'A standing stretch reaching both arms overhead with a slight lean back.',
    steps: [
      'Stand tall with your feet hip-width apart.',
      'Reach both arms overhead.',
      'Lengthen up through your fingertips and lean back only slightly.',
      'Hold and breathe.',
    ],
    mistakes: ['Leaning back from the lower back.', 'Shrugging the shoulders.'],
    easier: 'Keep your arms in front of you at a lower angle and skip the lean.',
  },
  'wall-dog': {
    summary: 'Hands on a wall, stepping back and hinging forward to stretch the back and shoulders.',
    steps: [
      'Stand facing a wall and place your hands on it at shoulder height.',
      'Walk your feet back and hinge forward from your hips.',
      'Let your chest sink toward the floor with your arms straight.',
      'Hold and breathe.',
    ],
    mistakes: ['Rounding the back.', 'Placing the hands too high.'],
    easier: 'Stay more upright with your hands higher on the wall.',
  },
  'wall-pecs': {
    related: ['door-stretch', 'arm-against-the-wall', 'chest-opener', 'chest-opener-arms-wide', 'seated-chest', 'arm-cross-body'],
    summary: 'A chest stretch with the forearm on a wall at shoulder height, turning the body away.',
    steps: [
      'Stand side-on to a wall and place your forearm on it, elbow at shoulder height.',
      'Step the near foot forward.',
      'Gently turn your body away from the wall.',
      'Hold, then switch sides.',
    ],
    mistakes: ['Placing the elbow above shoulder height.', 'Turning away too far, too fast.'],
    easier: 'Turn your body only slightly.',
  },
  'wide-leg-bend': {
    summary: 'A wide stance sinking into a squat, using the elbows to press the knees outward.',
    steps: [
      'Stand with your feet wide, toes turned slightly out.',
      'Sink down into a squat.',
      'Bring your hands together and press your elbows against the insides of your knees.',
      'Hold and breathe.',
    ],
    mistakes: ['Lifting the heels.', 'Letting the knees cave inward.'],
    easier: 'Stay higher and hold onto something in front of you.',
  },
};
