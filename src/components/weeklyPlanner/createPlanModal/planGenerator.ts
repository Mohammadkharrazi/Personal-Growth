import type { topicType } from "../../../@types/weekly";

export default function planGenerator(topics: topicType[], sumOfHours: number) {
  const priorities: number[] = [];
  let sumOfPriorities = 0;

  while (sumOfPriorities !== 100) {
    priorities.length = 0;

    for (let i = 0; i < topics.length; i++) {
      const randomNum = Math.floor(Math.random() * 100) + 1;
      priorities.push(randomNum);
    }

    sumOfPriorities = priorities.reduce((acc, num) => acc + num, 0);
  }

  const sortedPriorities = priorities.sort((a, b) => b - a);

  topics.map((obj, i) => (obj.priority = sortedPriorities[i]));

  topics.map(
    (obj) => (obj.numberOfHours = Math.floor((obj.priority / 100) * sumOfHours))
  );

  console.log(topics);
}
