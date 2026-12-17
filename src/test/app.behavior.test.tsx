import { describe, expect, it, beforeEach } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';
import { TempleVisual } from '../components/TempleVisual';
import { TEMPLE_INFO } from '../data/templeInfo';
import { HISTORY_MILESTONES } from '../data/history';
import { getSortedNews } from '../data/news';

function renderAt(initialRoute = '/') {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <AppRoutes />
    </MemoryRouter>
  );
}

describe('員林至賢宮網站實質行為模擬測試', () => {
  beforeEach(() => {
    window.scrollTo = () => {};
  });

  it('首頁渲染正確，且點擊主導覽列可順暢切換至各分頁', async () => {
    const user = userEvent.setup();
    renderAt('/');

    expect(screen.getByRole('img', { name: '員林至賢宮至賢古印標誌' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: TEMPLE_INFO.name })).toBeInTheDocument();
    expect(screen.getByText('北極玄天鎮守・瑤池慈光普照')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: '員林至賢宮外觀廟貌' })).toHaveAttribute(
      'src',
      '/images/temple-hero.jpg'
    );

    const nav = screen.getByRole('navigation', { name: '主導覽列' });

    await user.click(within(nav).getByRole('link', { name: '宮廟沿革' }));
    expect(
      screen.getByRole('heading', { level: 1, name: /從「明安堂」到「員林至賢宮」/ })
    ).toBeInTheDocument();

    await user.click(within(nav).getByRole('link', { name: '神尊介紹' }));
    expect(screen.getByRole('heading', { level: 1, name: '諸神護佑・聖殿分祀' })).toBeInTheDocument();

    await user.click(within(nav).getByRole('link', { name: '最新消息' }));
    expect(
      screen.getByRole('heading', { level: 1, name: '宮廟動態・慶典與公益紀實' })
    ).toBeInTheDocument();

    await user.click(within(nav).getByRole('link', { name: '參拜與交通' }));
    expect(
      screen.getByRole('heading', { level: 1, name: '蒞臨員林至賢宮參香指引' })
    ).toBeInTheDocument();
  });

  it('手機版漢堡選單可正確展開與收合', async () => {
    const user = userEvent.setup();
    renderAt('/');

    const toggleBtn = screen.getByRole('button', { name: '開啟導覽選單' });
    const navList = screen.getByRole('navigation', { name: '主導覽列' }).querySelector('ul')!;

    expect(toggleBtn).toHaveAttribute('aria-expanded', 'false');
    expect(navList).not.toHaveClass('open');

    await user.click(toggleBtn);
    expect(screen.getByRole('button', { name: '關閉導覽選單' })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
    expect(navList).toHaveClass('open');

    await user.click(within(navList).getByRole('link', { name: '宮廟沿革' }));
    expect(navList).not.toHaveClass('open');
  });

  it('宮廟沿革頁完整呈現五個歷史里程碑', () => {
    renderAt('/history');

    for (const milestone of HISTORY_MILESTONES) {
      expect(screen.getByText(milestone.year)).toBeInTheDocument();
      expect(screen.getByText(new RegExp(milestone.title))).toBeInTheDocument();
    }
  });

  it('神尊介紹頁正確區分一樓玄天上帝、二樓天母聖殿（暖金區塊）與陪祀神尊', () => {
    const { container } = renderAt('/deities');

    expect(screen.getByRole('heading', { level: 2, name: '北極玄天上帝' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: '無極瑤池金母大天尊' })
    ).toBeInTheDocument();
    expect(container.querySelector('.tianmu-hall')).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 3, name: '濟公禪師' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: '中壇元帥（太子元帥）' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: '華隆仙翁・銀屏仙姑' })
    ).toBeInTheDocument();
  });

  it('最新消息頁依日期由新到舊排序、支援分類篩選，並可點擊進入文章內頁與處理無效文章網址', async () => {
    const user = userEvent.setup();
    const sortedNews = getSortedNews();
    renderAt('/news');

    // 初始為全部，且依日期由新到舊排列
    const renderedArticles = screen.getAllByRole('article');
    expect(renderedArticles).toHaveLength(sortedNews.length);
    renderedArticles.forEach((articleEl, idx) => {
      expect(within(articleEl).getByText(sortedNews[idx].title)).toBeInTheDocument();
      expect(within(articleEl).getByText(sortedNews[idx].date)).toBeInTheDocument();
    });

    // 點擊「地方公益」
    await user.click(screen.getByRole('button', { name: '地方公益' }));
    const charityArticles = sortedNews.filter((a) => a.category === '地方公益');
    expect(screen.getAllByRole('article')).toHaveLength(charityArticles.length);
    expect(screen.getByText(charityArticles[0].title)).toBeInTheDocument();

    // 點回「全部」
    await user.click(screen.getByRole('button', { name: '全部' }));
    expect(screen.getAllByRole('article')).toHaveLength(sortedNews.length);

    // 點擊第一篇文章（最新日期）的「閱讀全文」進入內頁
    const readLinks = screen.getAllByRole('link', { name: /閱讀全文/ });
    await user.click(readLinks[0]);
    expect(
      screen.getByRole('heading', { level: 1, name: sortedNews[0].title })
    ).toBeInTheDocument();
    expect(screen.getByText(sortedNews[0].content[0])).toBeInTheDocument();

    // 測試不存在的 slug
    renderAt('/news/not-existing-article');
    expect(screen.getByRole('heading', { level: 1, name: '查無此則消息' })).toBeInTheDocument();
  });

  it('參拜與交通頁正確顯示地址、電話、開放時間、地圖與 FB 社團連結', () => {
    renderAt('/visit');

    expect(screen.getAllByText(TEMPLE_INFO.address).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(TEMPLE_INFO.phone).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(TEMPLE_INFO.openingHours).length).toBeGreaterThanOrEqual(1);

    const mapLink = screen.getByRole('link', { name: /Google 地圖導航/ });
    expect(mapLink).toHaveAttribute('href', TEMPLE_INFO.googleMapsUrl);

    const fbLink = screen.getByRole('link', { name: /前往員林至賢宮 FB 社團/ });
    expect(fbLink).toHaveAttribute('href', TEMPLE_INFO.facebookGroupUrl);
  });

  it('TempleVisual 圖片替換機制：無圖片時顯示 SVG，圖片載入失敗時自動退回 SVG', () => {
    const { rerender } = render(<TempleVisual alt="測試廟貌" motif="temple" />);
    expect(screen.getByRole('img', { name: '員林至賢宮・巍峨廟貌' })).toBeInTheDocument();

    rerender(<TempleVisual imageSrc="/images/custom-temple.jpg" alt="實拍廟貌" motif="temple" />);
    const img = screen.getByRole('img', { name: '實拍廟貌' });
    expect(img).toHaveAttribute('src', '/images/custom-temple.jpg');

    // 模擬圖片載入失敗，自動退回 SVG 圖騰
    fireEvent.error(img);
    expect(screen.getByRole('img', { name: '員林至賢宮・巍峨廟貌' })).toBeInTheDocument();
  });

  it('造訪未知路徑時顯示友善 404 頁面並可返回首頁', async () => {
    const user = userEvent.setup();
    renderAt('/some-invalid-route');

    expect(screen.getByRole('heading', { level: 1, name: '找不到您造訪的頁面' })).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /回到首頁/ }));
    expect(screen.getByRole('img', { name: '員林至賢宮至賢古印標誌' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: TEMPLE_INFO.name })).toBeInTheDocument();
  });
});

