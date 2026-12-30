export function createInterviewViewGroups(getFiles) {
  return [
    {
      text: '按公司风格',
      collapsed: true,
      items: getFiles('interview-bank/by-company'),
    },
    {
      text: '按面试轮次',
      collapsed: true,
      items: getFiles('interview-bank/by-round'),
    },
  ];
}
