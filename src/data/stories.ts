import s1 from "@/assets/gallery/healing-1.jpg";
import s2 from "@/assets/gallery/seedfare seeds.jpg";
import s3 from "@/assets/gallery/team launch.jpg";

export type Story = {
  slug: string;
  img: string;
  date: string;
  tag: string;
  title: string;
  excerpt: string;
  body: string[];
};

export const STORIES: Story[] = [
  {
    slug: "dancing-on-the-soil",
    img: s1,
    date: "Mar 2026",
    tag: "Healing",
    title: "What if dancing on the soil could heal a community?",
    excerpt:
      "How traditional movement, drumming, and shared breath are helping villages process generations of unspoken grief.",
    body: [
      "On a still morning in the eastern highlands, a circle forms barefoot on the earth. There are no chairs, no microphones — only a drum, a calabash of water, and the elders' quiet permission to begin.",
      "For three days, neighbours who had not spoken in years moved together. They stamped grief into the soil. They sang into the wind. They laughed in places that had only held silence.",
      "This is the work of Ziva Kwawakabva. We do not arrive with answers. We arrive with the practices our grandmothers carried — rhythm, breath, water, fire — and we trust the land to do the rest.",
      "By the final evening, a young mother said something that has stayed with us: 'I did not know my body remembered how to dance. I did not know my body remembered how to be held.'",
      "Healing, we are learning, is not an event. It is a return. And the soil has always been waiting.",
    ],
  },
  {
    slug: "indigenous-seeds",
    img: s2,
    date: "Feb 2026",
    tag: "Seedfare",
    title: "Indigenous seeds: the quiet revolution underfoot",
    excerpt:
      "Reviving heirloom varieties that our grandmothers protected — and what they teach us about resilience.",
    body: [
      "In a tin under her bed, Mbuya Sekai keeps fourteen varieties of millet. Some she has grown for sixty years. Some her mother grew before her. None of them appear on any government list.",
      "Our annual Seedfare is a gathering of these quiet custodians. Farmers travel from across the region carrying seeds wrapped in cloth, in gourds, in old envelopes. They trade. They tell stories. They remember.",
      "Indigenous seeds are not nostalgia. They are adapted to drought, to poor soils, to the particular rhythms of our rains. They are a living archive of climate wisdom.",
      "Each seed saved is a refusal — a refusal to forget, a refusal to depend, a refusal to let our food sovereignty be decided elsewhere.",
      "This year, 47 farmers exchanged over 200 varieties. The revolution is small. It fits in a hand. It is already underway.",
    ],
  },
  {
    slug: "appreciation-and-belonging",
    img: s3,
    date: "Jan 2026",
    tag: "Community",
    title: "Appreciation as a portal to belonging",
    excerpt:
      "Stories from our most recent gathering, where strangers became kin around a single shared question.",
    body: [
      "We opened the gathering with one question: 'What in your life right now are you grateful for that nobody else knows about?'",
      "The room — strangers, mostly — went quiet. Then, slowly, the answers came. A grandfather's hands. A daughter who started speaking again. The smell of rain on hot stone. A neighbour who showed up without being asked.",
      "Appreciation, we have come to believe, is not a soft practice. It is structural. It rewires how we see each other. It dissolves the loneliness that modern life keeps trying to sell us.",
      "By the end of the weekend, the strangers were exchanging phone numbers and seeds and recipes and grief. Belonging had quietly arrived through the back door.",
      "We will keep asking the question. The land is asking it too.",
    ],
  },
];