import type { LegacyAppNamespace } from '../../types/legacy-app';
import type { CheckinRewardOverlayProps } from '../../types/legacy-components';
import type { LegacyCssVars, RewardStage } from '../../types/legacy-runtime';

export function registerCheckinRewardOverlay(APP: LegacyAppNamespace) {
  const v = APP.v;
  const th = APP.th as RewardStage[];
  const ih = APP.ih as string;

  function CheckinRewardOverlay({ profile, onClose, onOpenLBS }: CheckinRewardOverlayProps) {
    let railRef = (0, v.useRef)<HTMLDivElement | null>(null);
    let currentStage = th.find((stage) => profile.recordDays < stage.days) || th[th.length - 1];
    let maxDays = th[th.length - 1].days;
    let progress = Math.min(profile.recordDays / maxDays * 100, 100);
    let daysToNext = Math.max(currentStage.days - profile.recordDays, 0);
    let unlockedCount = th.filter((stage) => profile.recordDays >= stage.days).length;
    let progressLabel = daysToNext > 0
      ? `本月 ${profile.recordDays}/${maxDays}天 · 差${daysToNext}天抽${currentStage.prize}`
      : `本月 ${profile.recordDays}/${maxDays}天 · 已进终极奖池`;

    (0, v.useEffect)(() => {
      let rail = railRef.current;
      if (!rail) return;
      let frame = window.requestAnimationFrame(() => {
        let current = rail.querySelector(`[aria-current="step"]`) as HTMLElement | null;
        if (!current) return;
        let left = current.offsetLeft + current.offsetWidth / 2 - rail.clientWidth / 2;
        rail.scrollTo({ left: Math.max(left, 0), behavior: `smooth` });
      });
      return () => window.cancelAnimationFrame(frame);
    }, [profile.recordDays]);

    const Component1590 = `button`;
    const Component1591 = `div`;
    const Component1592 = `img`;
    const Component1593 = `button`;
    const Component1594 = `strong`;
    const Component1595 = `p`;
    const Component1596 = `i`;
    const Component1597 = `div`;
    const Component1598 = `div`;
    const Component1599 = `header`;
    const Component1600 = `strong`;
    const Component1601 = `span`;
    const Component1602 = `article`;
    const Component1603 = `strong`;
    const Component1604 = `span`;
    const Component1605 = `article`;
    const Component1606 = `strong`;
    const Component1607 = `span`;
    const Component1608 = `article`;
    const Component1609 = `div`;
    const Component1610 = `span`;
    const Component1611 = `strong`;
    const Component1612 = `div`;
    const Component1613 = `button`;
    const Component1614 = `div`;
    const Component1615 = `i`;
    const Component1616 = `b`;
    const Component1617 = `div`;
    const Component1628 = `div`;
    const Component1629 = `div`;
    const Component1630 = `div`;
    const Component1631 = `strong`;
    const Component1632 = `span`;
    const Component1633 = `div`;
    const Component1634 = `button`;
    const Component1635 = `p`;
    const Component1636 = `footer`;
    const Component1637 = `section`;
    const Component1638 = `div`;
    const railStyle: LegacyCssVars = { '--reward-progress': `${progress}%` };

    return <Component1638 className={`mc-reward-layer`}><Component1590 className={`mc-reward-backdrop`} type={`button`} aria-label={`关闭打卡活动`} onClick={onClose} /><Component1637 className={`mc-reward-sheet`} aria-label={`打卡激励活动`}><Component1591 className={`mc-reward-handle`} /><Component1599 className={`mc-reward-hero`}><Component1592 src={ih} alt={``} /><Component1593 type={`button`} aria-label={`关闭`} onClick={onClose}>{`×`}</Component1593><Component1598 className={`mc-reward-hero-progress`}><Component1594>{`已打卡 `}{profile.recordDays}{` 天`}</Component1594><Component1595>{progressLabel}</Component1595><Component1597 className={`mc-reward-meter`}><Component1596 style={{ width: `${progress}%` }} /></Component1597></Component1598></Component1599><Component1609 className={`mc-reward-badges`}><Component1602><Component1600>{`最高奖`}</Component1600><Component1601>{`iPhone 16 Pro`}</Component1601></Component1602><Component1605><Component1603>{`加码`}</Component1603><Component1604>{`14天进阶奖池`}</Component1604></Component1605><Component1608><Component1606>{`今日`}</Component1606><Component1607>{`补一条多一次机会`}</Component1607></Component1608></Component1609><Component1630 className={`mc-reward-guidance`}><Component1614 className={`mc-reward-guide-head`}><Component1612><Component1610>{`阶段奖励路线`}</Component1610><Component1611>{unlockedCount}{`/`}{th.length}{` 已解锁 · 当前 `}{currentStage.stage}</Component1611></Component1612><Component1613 type={`button`} onClick={() => { onClose(); onOpenLBS?.(); }}>{`补打卡`}</Component1613></Component1614><Component1629 className={`mc-reward-stage-rail`} ref={railRef} style={railStyle}><Component1617 className={`mc-reward-track`} aria-hidden={`true`}><Component1615 /><Component1616 /></Component1617><Component1628 className={`mc-reward-stage-list`}>{th.map((stage) => {
      let unlocked = profile.recordDays >= stage.days;
      let isCurrent = stage.days === currentStage.days && !unlocked;
      let gap = Math.max(stage.days - profile.recordDays, 0);
      const Component1618 = `i`;
      const Component1619 = `span`;
      const Component1620 = `div`;
      const Component1621 = `img`;
      const Component1622 = `div`;
      const Component1623 = `span`;
      const Component1624 = `strong`;
      const Component1625 = `em`;
      const Component1626 = `button`;
      const Component1627 = `article`;
      const stageStyle: LegacyCssVars = { '--reward-tone': stage.tone };
      return <Component1627 className={`${unlocked ? `is-unlocked` : ``} ${isCurrent ? `is-current` : ``}`} style={stageStyle} aria-current={isCurrent ? `step` : undefined} aria-label={`${stage.stage}，${stage.title}，${stage.desc}`} key={stage.days}><Component1620 className={`mc-reward-stage-pin`}><Component1618 /><Component1619>{unlocked ? `✓` : stage.days}</Component1619></Component1620><Component1622 className={`mc-reward-prize`}><Component1621 src={stage.image} alt={``} /></Component1622><Component1623>{stage.days}{` 天`}</Component1623><Component1624>{stage.title}</Component1624><Component1625>{unlocked ? `已解锁` : isCurrent ? `当前还差 ${gap} 天` : `还差 ${gap} 天`}</Component1625>{isCurrent && <Component1626 className={`mc-reward-stage-cta`} type={`button`} onClick={() => { onClose(); onOpenLBS?.(); }}>{`去补一条`}</Component1626>}</Component1627>;
    })}</Component1628></Component1629></Component1630><Component1636 className={`mc-reward-footer`}><Component1633 className={`mc-reward-reminder`}><Component1631>{daysToNext > 0 ? `今天补一条，离${currentStage.title}更近一步` : `继续打卡，保持终极奖池资格`}</Component1631><Component1632>{`完成有效足迹后，路线进度会自动推进。`}</Component1632></Component1633><Component1634 type={`button`} onClick={() => { onClose(); onOpenLBS?.(); }}>{`继续打卡`}</Component1634><Component1635>{`奖品为 demo 活动权益展示，完成目标后进入抽奖池。`}</Component1635></Component1636></Component1637></Component1638>;
  }
  return { CheckinRewardOverlay };
}
