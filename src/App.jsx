import React, { useState, useEffect, useRef } from 'react';

// --- 純線條 SVG 圖示 (Line Art Icons) ---
const IconMic = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" y1="19" x2="12" y2="23"></line><line x1="8" y1="23" x2="16" y2="23"></line></svg>;
const IconSearch = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const IconUser = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const IconHeart = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>;
const IconBookmark = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>;
const IconBookmarkSolid = () => <svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>;
const IconMessage = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>;
const IconChevronLeft = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><polyline points="15 18 9 12 15 6"></polyline></svg>;
const IconChevronRight = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><polyline points="9 18 15 12 9 6"></polyline></svg>;
const IconPlay = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>;
const IconPause = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>;
const IconSend = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>;
const IconMore = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>;
const IconInfo = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>;
const IconEdit = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>;
const IconClose = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const IconUsers = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>;
const IconClock = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>;
const IconChefHat = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-full h-full"><path d="M6 13.87A4 4 0 0 1 7.41 6a5.11 5.11 0 0 1 1.05-1.54 5 5 0 0 1 7.08 0A5.11 5.11 0 0 1 16.59 6 4 4 0 0 1 18 13.87V21H6Z"></path><line x1="6" y1="17" x2="18" y2="17"></line></svg>;

// Mock Data & Config
const CATEGORIES = ['全部', '台式', '客家', '閩南', '原民', '其他'];
const INITIAL_RECIPES = [
  // isMine 用來判斷是不是自己發布的，只有自己發布的會在「已發佈」出現並可編輯
  { id: 1, title: '阿嬤的紅燒肉', category: '閩南', date: '2026/04/22', isMine: true, author: 'James 廚神' }, 
  { id: 2, title: '馬告烤豬肉', category: '原民', date: '2026/03/15', isMine: false, author: '達魯' },
  { id: 3, title: '客家小炒', category: '客家', date: '2026/03/10', isMine: false, author: '陳阿姨' }, 
  { id: 4, title: '三杯雞', category: '台式', date: '2026/02/20', isMine: true, author: 'James 廚神' },
  { id: 5, title: '滷肉飯', category: '台式', date: '2026/02/10', isMine: false, author: '王伯伯' }, 
  { id: 6, title: '蔥爆牛肉', category: '其他', date: '2026/01/05', isMine: true, author: 'James 廚神' },
  
  // 新增的要求食譜 (設定為別人分享的)
  { id: 7, title: '客家鹹湯圓', category: '客家', date: '2026/04/10', isMine: false, author: '客家小館' },
  { id: 8, title: '薑絲大腸', category: '客家', date: '2026/04/12', isMine: false, author: '陳阿姨' },
  { id: 9, title: '炒粄條', category: '客家', date: '2026/04/15', isMine: false, author: '阿婆' },
  { id: 10, title: '紅龜粿', category: '閩南', date: '2026/04/18', isMine: false, author: '林媽媽' },
  { id: 11, title: '小米奇那富', category: '原民', date: '2026/04/05', isMine: false, author: '巴奈' },
  { id: 12, title: '炸山蘇', category: '原民', date: '2026/04/08', isMine: false, author: '達魯' },
  { id: 13, title: '石頭火鍋', category: '原民', date: '2026/04/20', isMine: false, author: '馬耀' },
];

export default function App() {
  // Navigation & Core State
  const [currentView, setCurrentView] = useState('login');
  const [username, setUsername] = useState('');
  
  // Recording State
  const [recordingTime, setRecordingTime] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  
  // Data State
  const [recipesList, setRecipesList] = useState(INITIAL_RECIPES);
  const [draftsList, setDraftsList] = useState([
    { id: 101, title: '家傳白菜卷', date: '2026/03/20' },
    { id: 102, title: '竹筒飯', date: '2026/03/12' }
  ]);
  
  // Collections (Folders) State
  const [collections, setCollections] = useState([
    { id: 1, name: '甜點', recipes: [] },
    { id: 2, name: '家人', recipes: [] },
    { id: 3, name: '麵類', recipes: [] }
  ]);
  const [activeCollectionId, setActiveCollectionId] = useState(null);
  const [recipeSourceView, setRecipeSourceView] = useState('explore');
  
  // Changed to store full recipe object to access author info easily
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  
  // Explore Search & Filter
  const [activeCategory, setActiveCategory] = useState('全部');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Editor State
  const [draftMode, setDraftMode] = useState('new'); // 'new', 'edit_draft', 'edit_uploaded'
  const [activeRecipeId, setActiveRecipeId] = useState(null);
  const [draftTitle, setDraftTitle] = useState('阿嬤的紅燒肉');
  const [draftStory, setDraftStory] = useState('記得小時候，我總愛搬張小板凳坐在灶腳，看著阿嬤把那一塊塊肥瘦相間的五花肉投入大鍋。她總說：「囡仔，紅燒肉要好吃，心不能急。」...');
  const [draftSteps, setDraftSteps] = useState('1. 薑切片，青蔥切段，辣椒切斜半。\n2. 把五花肉切成厚度相差2公分塊狀。');
  const [draftIngredients, setDraftIngredients] = useState([
    { name: '五花肉', amount: '600g' },
    { name: '薑片', amount: '30g' },
    { name: '青蔥', amount: '2支' }
  ]);
  const [draftImage, setDraftImage] = useState(null);
  
  const fileInputRef = useRef(null);

  // Popups & Modals State
  const [showDraftNotice, setShowDraftNotice] = useState(false);
  const [showPublishSuccess, setShowPublishSuccess] = useState(false);
  const [showDraftSuccess, setShowDraftSuccess] = useState(false);
  const [showAddCollection, setShowAddCollection] = useState(false);
  const [showRenameCollection, setShowRenameCollection] = useState(null);
  const [showDeleteCollection, setShowDeleteCollection] = useState(null);
  const [showSaveToFolder, setShowSaveToFolder] = useState(null);
  
  const [newCollectionName, setNewCollectionName] = useState('');
  const [editCollectionName, setEditCollectionName] = useState('');
  const [itemToDelete, setItemToDelete] = useState(null);

  // Timer simulation
  useEffect(() => {
    let interval;
    if (currentView === 'record_active' && isRecording) {
      interval = setInterval(() => setRecordingTime(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [currentView, isRecording]);

  // Hide draft notice when navigating away from record_start
  useEffect(() => {
    if (currentView !== 'record_start') {
      setShowDraftNotice(false);
    }
  }, [currentView]);

  // Remove "isNew" (Yellow background) automatically after 5 seconds
  useEffect(() => {
    const hasNew = recipesList.some(r => r.isNew);
    if (hasNew) {
      const timer = setTimeout(() => {
        setRecipesList(prev => prev.map(r => ({ ...r, isNew: false })));
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [recipesList]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  // --- Collection & Bookmark Helpers ---
  const isSaved = (recipeId) => collections.some(c => c.recipes.some(r => r.id === recipeId));

  const handleBookmarkClick = (e, recipe) => {
    e.stopPropagation();
    if (isSaved(recipe.id)) {
      setCollections(collections.map(c => ({
        ...c, 
        recipes: c.recipes.filter(r => r.id !== recipe.id)
      })));
    } else {
      setShowSaveToFolder(recipe);
    }
  };

  const saveToFolder = (folderId) => {
    setCollections(collections.map(c => {
      if (c.id === folderId) {
        return { ...c, recipes: [...c.recipes, showSaveToFolder] };
      }
      return c;
    }));
    setShowSaveToFolder(null);
  };

  const removeFromFolder = (folderId, recipeId, e) => {
    e.stopPropagation();
    setCollections(collections.map(c => {
      if (c.id === folderId) {
        return { ...c, recipes: c.recipes.filter(r => r.id !== recipeId) };
      }
      return c;
    }));
  };

  // --- Editors Helpers ---
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setDraftImage(URL.createObjectURL(file));
    }
  };

  const handleIngredientChange = (index, field, value) => {
    const newIng = [...draftIngredients];
    newIng[index][field] = value;
    setDraftIngredients(newIng);
  };

  const resetEditor = (mode, recipeData = null) => {
    setDraftMode(mode);
    setDraftImage(null);
    if (recipeData) {
      setActiveRecipeId(recipeData.id);
      setDraftTitle(recipeData.title || '');
      setDraftStory(recipeData.story || '這是一段關於這道菜的美好回憶...');
      setDraftSteps(recipeData.steps || '1. 準備好所有食材。\n2. 下鍋烹煮至熟透即可享用。');
      setDraftIngredients(recipeData.ingredients || [{ name: '食材A', amount: '適量' }]);
    } else {
      setActiveRecipeId(null);
      setDraftTitle('阿嬤的紅燒肉');
      setDraftStory('記得小時候，我總愛搬張小板凳坐在灶腳...');
      setDraftSteps('1. 薑切片，青蔥切段，辣椒切斜半。\n2. 把五花肉切成厚度相差2公分塊狀。');
      setDraftIngredients([
        { name: '五花肉', amount: '600g' },
        { name: '薑片', amount: '30g' },
        { name: '青蔥', amount: '2支' }
      ]);
    }
  };

  // Actions
  const handleLogin = () => {
    setCurrentView('record_start');
  };

  const checkDraftsManual = () => {
    if (draftsList.length > 0) setShowDraftNotice(true);
  };

  const handleSaveDraft = () => {
    const dateStr = new Date().toLocaleDateString('zh-TW');
    if (draftMode === 'new') {
      const newDraft = { id: Date.now(), title: draftTitle, date: dateStr };
      setDraftsList([newDraft, ...draftsList]);
    } else if (draftMode === 'edit_draft') {
      setDraftsList(draftsList.map(d => d.id === activeRecipeId ? { ...d, title: draftTitle, date: dateStr } : d));
    }
    setCurrentView('drafts_list');
    setShowDraftSuccess(true);
    setTimeout(() => setShowDraftSuccess(false), 3000);
  };

  const handlePublish = () => {
    const newRecipe = { 
      id: Date.now(), 
      title: draftTitle, 
      category: '其他', 
      date: new Date().toLocaleDateString('zh-TW'),
      isNew: true,
      isMine: true,
      author: username || 'James 廚神'
    };
    
    if (draftMode === 'edit_draft') {
      setDraftsList(draftsList.filter(d => d.id !== activeRecipeId));
    }

    setRecipesList([newRecipe, ...recipesList]);
    setActiveCategory('全部');
    setSearchQuery('');
    setCurrentView('explore');
    setShowPublishSuccess(true);
    setTimeout(() => setShowPublishSuccess(false), 3000);
  };

  const handleUpdatePublished = () => {
    setRecipesList(recipesList.map(r => r.id === activeRecipeId ? { ...r, title: draftTitle } : r));
    setCurrentView('uploaded');
  };

  const confirmDeleteRecipe = () => {
    if (itemToDelete.isDraft) {
      // 如果是草稿，從 draftsList 刪除
      setDraftsList(draftsList.filter(d => d.id !== itemToDelete.id));
    } else {
      // 如果是已發佈，從 recipesList 刪除
      setRecipesList(recipesList.filter(r => r.id !== itemToDelete.id));
    }
    setItemToDelete(null);
  };

  const confirmDeleteFolder = () => {
    setCollections(collections.filter(c => c.id !== showDeleteCollection.id));
    setShowDeleteCollection(null);
  };

  const confirmRenameFolder = () => {
    if (editCollectionName) {
      setCollections(collections.map(c => c.id === showRenameCollection.id ? { ...c, name: editCollectionName } : c));
    }
    setShowRenameCollection(null);
  };

  const openRecipe = (recipeObj, source = 'explore') => {
  setSelectedRecipe(recipeObj);
  setRecipeSourceView(source); // 記錄是從哪裡點進去的
  setCurrentView('recipe_detail');
};

  const filteredRecipes = recipesList.filter(r => {
    const matchesCategory = activeCategory === '全部' || r.category === activeCategory;
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // --- Views Rendering Functions ---

  const renderLoginView = () => (
    <div className="flex flex-col items-center justify-center h-full p-8 px-10 relative">
      <div className="w-24 h-24 border-2 border-black rounded-full mb-6"></div>
      <h1 className="text-[32px] font-bold tracking-widest mb-16">聲音食譜</h1>
      
      <div className="w-full flex flex-col gap-3">
        <label className="text-[17px] font-bold">請輸入使用者名稱</label>
        <input 
          type="text" 
          placeholder="例如：James 廚神"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border-2 border-black rounded-xl p-4 text-lg bg-transparent focus:outline-none placeholder-gray-400"
        />
      </div>

      <button 
        onClick={handleLogin}
        disabled={!username}
        className="w-full mt-8 border-2 border-black rounded-full p-4 text-[18px] font-bold disabled:opacity-30 hover:bg-gray-50 active:bg-gray-100 transition-colors"
      >
        進入廚房
      </button>
    </div>
  );

  const renderRecordStartView = () => (
    <div className="flex flex-col h-full relative">
      <button 
        onClick={checkDraftsManual}
        className="absolute top-12 left-4 p-4 w-16 h-16 flex items-center justify-center active:scale-95 text-black"
      >
        <div className="w-10 h-10"><IconInfo /></div>
      </button>
      <div className="flex-1 flex flex-col items-center justify-center pb-20">
        <button 
          onClick={() => {
            setRecordingTime(0);
            setIsRecording(true);
            setCurrentView('record_active');
          }}
          className="w-48 h-48 rounded-full border-[3px] border-black flex items-center justify-center hover:bg-gray-50 active:scale-95 transition-all bg-white mb-8"
        >
          <div className="w-20 h-20"><IconMic /></div>
        </button>
        <span className="font-bold text-3xl tracking-wide">點擊開始錄製</span>
      </div>
    </div>
  );

  const renderRecordActiveView = () => (
    <div className="flex flex-col h-full relative pb-24">
      <button 
        onClick={() => setCurrentView('record_start')}
        className="absolute top-12 left-4 p-4 -ml-2 w-14 h-14 active:scale-90 transition-transform"
      >
        <IconChevronLeft />
      </button>
      
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="text-6xl font-mono tracking-wider mb-16 mt-10">
          {formatTime(recordingTime)}
        </div>
        
        <div className="flex items-center gap-1.5 h-24 mb-24 opacity-80">
          {[...Array(15)].map((_, i) => (
            <div key={i} className={`w-2 bg-black rounded-full ${isRecording ? 'animate-pulse' : ''}`} style={{
              height: `${Math.max(20, Math.random() * 100)}%`,
              animationDelay: `${i * 0.1}s`
            }} />
          ))}
        </div>

        <div className="flex gap-10">
          <button 
            onClick={() => setIsRecording(!isRecording)}
            className="w-20 h-20 border-2 border-black rounded-full flex items-center justify-center active:bg-gray-100 transition-colors"
          >
            <div className="w-8 h-8">{isRecording ? <IconPause /> : <IconPlay />}</div>
          </button>
          <button 
            onClick={() => {
              resetEditor('new');
              setCurrentView('draft_edit');
            }}
            className="w-20 h-20 border-2 border-black rounded-full flex items-center justify-center active:bg-gray-100 transition-colors"
          >
            <div className="w-8 h-8 ml-[-2px] mt-[2px]"><IconSend /></div>
          </button>
        </div>
      </div>
    </div>
  );

  const renderDraftEditView = () => {
    const isNew = draftMode === 'new';
    
    return (
      <div className="flex flex-col h-full bg-white relative">
        <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
        
        <div className="flex justify-between items-center p-5 border-b-2 border-black bg-white z-10 sticky top-0 pt-12">
          <button 
            className="px-4 py-2 border-2 border-black rounded-lg font-bold text-sm active:scale-95 transition-transform" 
            onClick={() => setCurrentView(isNew ? 'record_start' : 'drafts_list')}
          >
            取消
          </button>
          <button 
            className="px-4 py-2 border-2 border-black rounded-lg font-bold text-sm active:scale-95 transition-transform" 
            onClick={handleSaveDraft}
          >
            {isNew ? '存草稿' : '更新草稿'}
          </button>
          <button 
            className="px-4 py-2 border-2 border-black rounded-lg font-bold text-sm bg-black text-white active:scale-95 transition-transform" 
            onClick={() => setCurrentView('preview_draft')}
          >
            預覽
          </button>
        </div>
        
        <div className="p-6 flex flex-col gap-6 overflow-y-auto hide-scrollbar pb-10">
          {draftImage && (
            <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border-2 border-black">
              <img src={draftImage} alt="Recipe" className="w-full h-full object-cover" />
            </div>
          )}

          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-end">
              <label className="text-[15px] font-bold">食譜名稱</label>
              <button onClick={() => fileInputRef.current?.click()} className="text-xs text-gray-700 font-bold flex items-center gap-1 border-b border-gray-400 pb-0.5 active:opacity-50">
                <div className="w-3 h-3"><IconEdit/></div>添加照片
              </button>
            </div>
            <input 
              type="text" 
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              className="border-2 border-black rounded-lg p-3 text-lg bg-white focus:bg-gray-50 focus:outline-none transition-colors" 
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-3">
              <label className="text-[15px] font-bold">食材</label>
              <span className="text-xs text-gray-500 flex items-center gap-1"><div className="w-3 h-3"><IconEdit/></div>點擊欄位編輯</span>
            </div>
            <div className="flex flex-col gap-2">
              {draftIngredients.map((ing, idx) => (
                <div key={idx} className="flex justify-between gap-2 text-sm py-1 border-b border-dashed border-gray-300">
                  <span className="flex items-center gap-2 w-full">
                    <div className="w-1.5 h-1.5 bg-black rounded-full shrink-0"></div>
                    <input 
                      value={ing.name} 
                      onChange={(e) => handleIngredientChange(idx, 'name', e.target.value)}
                      className="bg-transparent w-full focus:outline-none font-medium" 
                    />
                  </span>
                  <input 
                    value={ing.amount} 
                    onChange={(e) => handleIngredientChange(idx, 'amount', e.target.value)}
                    className="bg-transparent w-24 text-right focus:outline-none" 
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-[15px] font-bold">步驟</label>
              <span className="text-xs text-gray-500 flex items-center gap-1"><div className="w-3 h-3"><IconEdit/></div>點擊欄位編輯</span>
            </div>
            <textarea 
              value={draftSteps}
              onChange={(e) => setDraftSteps(e.target.value)}
              className="w-full h-[120px] text-sm leading-relaxed bg-white border border-dashed border-gray-300 rounded p-2 focus:outline-none focus:bg-gray-50 resize-none" 
            />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-[15px] font-bold">故事</label>
              <span className="text-xs text-gray-500 flex items-center gap-1"><div className="w-3 h-3"><IconEdit/></div>點擊欄位編輯</span>
            </div>
            <textarea 
              value={draftStory}
              onChange={(e) => setDraftStory(e.target.value)}
              className="w-full h-[180px] text-sm leading-relaxed bg-white border border-dashed border-gray-300 rounded p-2 focus:outline-none focus:bg-gray-50 resize-none" 
            />
          </div>
        </div>
      </div>
    );
  };

  const renderUploadedEditView = () => (
    <div className="flex flex-col h-full bg-white relative">
      <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
      
      <div className="flex justify-between items-center p-5 border-b-2 border-black bg-white z-10 sticky top-0 pt-12">
        <button 
          className="px-4 py-2 border-2 border-black rounded-lg font-bold text-sm active:scale-95 transition-transform" 
          onClick={() => setCurrentView('uploaded')}
        >
          取消
        </button>
        <button 
          className="px-4 py-2 border-2 border-black rounded-lg font-bold text-sm bg-black text-white active:scale-95 transition-transform" 
          onClick={handleUpdatePublished}
        >
          完成
        </button>
      </div>
      
      <div className="p-6 flex flex-col gap-6 overflow-y-auto hide-scrollbar pb-10">
        {draftImage && (
          <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border-2 border-black">
            <img src={draftImage} alt="Recipe" className="w-full h-full object-cover" />
          </div>
        )}

        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-end">
            <label className="text-[15px] font-bold">食譜名稱</label>
            <button onClick={() => fileInputRef.current?.click()} className="text-xs text-gray-700 font-bold flex items-center gap-1 border-b border-gray-400 pb-0.5 active:opacity-50">
              <div className="w-3 h-3"><IconEdit/></div>更改照片
            </button>
          </div>
          <input 
            type="text" 
            value={draftTitle}
            onChange={(e) => setDraftTitle(e.target.value)}
            className="border-2 border-black rounded-lg p-3 text-lg bg-white focus:bg-gray-50 focus:outline-none transition-colors" 
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-[15px] font-bold">食材</label>
            <span className="text-xs text-gray-500">點擊欄位編輯</span>
          </div>
          <div className="flex flex-col gap-2">
            {draftIngredients.map((ing, idx) => (
              <div key={idx} className="flex justify-between gap-2 text-sm py-1 border-b border-dashed border-gray-300">
                <span className="flex items-center gap-2 w-full">
                  <div className="w-1.5 h-1.5 bg-black rounded-full shrink-0"></div>
                  <input 
                    value={ing.name} 
                    onChange={(e) => handleIngredientChange(idx, 'name', e.target.value)}
                    className="bg-transparent w-full focus:outline-none font-medium" 
                  />
                </span>
                <input 
                  value={ing.amount} 
                  onChange={(e) => handleIngredientChange(idx, 'amount', e.target.value)}
                  className="bg-transparent w-24 text-right focus:outline-none" 
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[15px] font-bold">步驟</label>
          <textarea 
            value={draftSteps}
            onChange={(e) => setDraftSteps(e.target.value)}
            className="w-full h-[120px] text-sm leading-relaxed bg-white border border-dashed border-gray-300 rounded p-2 focus:outline-none focus:bg-gray-50 resize-none" 
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="text-[15px] font-bold">故事</label>
          <textarea 
            value={draftStory}
            onChange={(e) => setDraftStory(e.target.value)}
            className="w-full h-[180px] text-sm leading-relaxed bg-white border border-dashed border-gray-300 rounded p-2 focus:outline-none focus:bg-gray-50 resize-none" 
          />
        </div>
      </div>
    </div>
  );

  const renderPreviewDraftView = () => (
    <div className="flex flex-col h-full bg-white relative">
      <div className="flex justify-between items-center p-5 border-b-2 border-black bg-white z-10 sticky top-0 pt-12">
        <button className="px-5 py-2 border-2 border-black rounded-lg font-bold text-sm active:scale-95" onClick={() => setCurrentView('draft_edit')}>返回</button>
        <button className="px-5 py-2 border-2 border-black rounded-lg font-bold text-sm bg-black text-white active:scale-95" onClick={handlePublish}>發布</button>
      </div>
      
      <div className="p-6 flex flex-col gap-6 overflow-y-auto hide-scrollbar pb-10">
        <h2 className="text-xl font-bold">{draftTitle}</h2>
        
        {draftImage ? (
           <div className="w-full aspect-[4/3] rounded-xl overflow-hidden border-2 border-black">
             <img src={draftImage} alt="Recipe" className="w-full h-full object-cover" />
           </div>
        ) : (
          <div className="w-full aspect-[4/3] border-2 border-black border-dashed rounded-xl flex items-center justify-center">
            <span className="text-gray-400 font-bold text-sm">圖片預覽</span>
          </div>
        )}

        <div className="flex gap-6 justify-center border-b border-gray-200 pb-4">
          <span className="flex items-center gap-2 text-sm font-bold"><div className="w-5 h-5"><IconUsers/></div> 6 人</span>
          <span className="flex items-center gap-2 text-sm font-bold"><div className="w-5 h-5"><IconClock/></div> 60 分鐘</span>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-2">故事</h3>
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{draftStory}</p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-2">食材</h3>
          <div className="text-sm flex flex-col gap-1">
            {draftIngredients.map((ing, idx) => (
              <div key={idx} className="flex justify-between py-1 border-b border-dashed border-gray-200">
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-black rounded-full"></div>{ing.name}</span>
                <span>{ing.amount}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-2">步驟</h3>
          <div className="text-sm flex flex-col gap-3">
            {draftSteps.split('\n').filter(s => s.trim() !== '').map((step, idx) => (
              <div key={idx} className="flex gap-3">
                <span className="font-bold text-lg leading-none mt-0.5">{idx + 1}</span>
                <p className="whitespace-pre-wrap">{step.replace(/^\d+\.\s*/, '')}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderRecipeDetailView = () => (
    <div className="flex flex-col h-full bg-white relative">
      <div className="flex items-center p-4 border-b-2 border-black sticky top-0 bg-white z-10 pt-12">
        <button onClick={() => setCurrentView(recipeSourceView)} className="p-4 -ml-4 w-16 h-16 flex items-center justify-center active:scale-90 transition-transform">
          <IconChevronLeft />
        </button>
        <h2 className="ml-1 font-bold text-[18px] truncate max-w-[200px]">{selectedRecipe?.title}</h2>
      </div>
      
      <div className="p-6 flex flex-col gap-6 overflow-y-auto hide-scrollbar pb-10">
        <div>
          <span className="text-sm font-bold text-gray-500 mb-2 block">作者：{selectedRecipe?.author || '未知'}</span>
          <div className="w-full aspect-[4/3] border-2 border-black border-dashed rounded-xl flex items-center justify-center bg-gray-50">
            <span className="text-gray-400 font-bold text-sm">圖片</span>
          </div>
        </div>

        <div className="flex gap-6 justify-center border-b border-gray-200 pb-4">
          <span className="flex items-center gap-2 text-sm font-bold"><div className="w-5 h-5"><IconUsers/></div> 4 人</span>
          <span className="flex items-center gap-2 text-sm font-bold"><div className="w-5 h-5"><IconClock/></div> 45 分鐘</span>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-2">故事</h3>
          <p className="text-sm leading-relaxed">這是一段關於這道菜的美好回憶，傳承了家裡的溫暖味道...</p>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-2">食材</h3>
          <div className="text-sm flex flex-col gap-1">
            <div className="flex justify-between py-1 border-b border-dashed border-gray-200"><span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-black rounded-full"></div>主要食材</span><span>適量</span></div>
            <div className="flex justify-between py-1 border-b border-dashed border-gray-200"><span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-black rounded-full"></div>配料</span><span>少許</span></div>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-lg mb-2">步驟</h3>
          <div className="text-sm flex flex-col gap-3">
            <div className="flex gap-3"><span className="font-bold text-lg leading-none mt-0.5">1</span><p>準備好所有食材。</p></div>
            <div className="flex gap-3"><span className="font-bold text-lg leading-none mt-0.5">2</span><p>下鍋烹煮至熟透即可享用。</p></div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderExploreView = () => (
    <div className="flex flex-col h-full bg-white">
      <div className="px-5 pt-12 pb-4 flex items-center justify-between gap-4">
        <div className="flex-1 flex items-center border-2 border-black rounded-full px-5 py-2.5 bg-white shadow-sm focus-within:border-gray-500 transition-colors">
          <input 
            type="text" 
            placeholder="搜尋食譜..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full text-[15px] text-black font-medium bg-transparent focus:outline-none"
          />
          <div className="w-4 h-4 text-gray-500"><IconSearch /></div>
        </div>
        <button onClick={() => setCurrentView('profile')} className="w-11 h-11 border-2 border-black rounded-full flex items-center justify-center active:bg-gray-100 transition-colors flex-shrink-0">
          <div className="w-5 h-5"><IconUser /></div>
        </button>
      </div>

      <div className="px-5 py-1 flex gap-2.5 overflow-x-auto hide-scrollbar">
        {CATEGORIES.map((cat) => (
          <button 
            key={cat} 
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-4 py-1.5 border-2 border-black rounded-full text-sm font-bold transition-colors ${activeCategory === cat ? 'bg-black text-white' : 'bg-transparent text-black active:bg-gray-100'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="w-full h-[2px] bg-black mt-3 mb-1"></div>

      <div className="flex-1 px-5 py-4 overflow-y-auto hide-scrollbar grid grid-cols-2 gap-4 pb-28 auto-rows-max bg-gray-50/50">
        {filteredRecipes.length === 0 && (
          <div className="col-span-2 text-center text-gray-500 mt-10">找不到符合的食譜</div>
        )}
        {filteredRecipes.map(recipe => (
          <div key={recipe.id} onClick={() => openRecipe(recipe, 'explore')} className="border-2 border-black rounded-xl p-3 flex flex-col hover:bg-gray-50 transition-colors cursor-pointer bg-white active:scale-[0.98]">
            <div className={`w-full aspect-[4/4] border-2 border-black border-dashed rounded-lg mb-2 flex items-center justify-center ${recipe.isNew ? 'bg-yellow-100' : 'bg-transparent'}`}>
              <span className="text-xs text-gray-500 font-bold text-center px-2">{recipe.isNew ? '剛發佈' : '圖片'}</span>
            </div>
            <h4 className="font-bold text-[14px] mb-2 truncate leading-tight">
              {recipe.title}
            </h4>
            <div className="flex justify-between items-center mt-auto">
              <div className="flex gap-2">
                <div className="w-5 h-5"><IconHeart /></div>
                <div className="w-5 h-5"><IconMessage /></div>
              </div>
              <button onClick={(e) => handleBookmarkClick(e, recipe)} className="w-5 h-5 active:scale-90 transition-transform">
                {isSaved(recipe.id) ? <IconBookmarkSolid /> : <IconBookmark />}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProfileView = () => (
    <div className="flex flex-col h-full bg-white relative">
      <div className="pt-16 pb-8 px-6 border-b-2 border-black flex justify-between items-center">
        <button onClick={() => setCurrentView('explore')} className="p-4 -ml-4 w-16 h-16 flex items-center justify-center active:scale-90 transition-transform">
          <IconChevronLeft />
        </button>
        
        <div className="flex items-center gap-4 ml-auto">
          <h2 className="text-xl font-bold truncate text-right">{username || 'James 廚神'}</h2>
          <div className="w-14 h-14 border-2 border-black rounded-full flex items-center justify-center flex-shrink-0">
            <div className="w-7 h-7"><IconUser /></div>
          </div>
        </div>
      </div>

      <div className="p-6 flex flex-col gap-4 mt-2">
        <button onClick={() => setCurrentView('collections')} className="flex items-center justify-between p-5 border-2 border-black rounded-xl active:bg-gray-50 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-5 h-5"><IconBookmark /></div>
            <span className="text-lg font-bold">我的收藏</span>
          </div>
          <div className="w-5 h-5"><IconChevronRight /></div>
        </button>
        
        <button onClick={() => setCurrentView('uploaded')} className="flex items-center justify-between p-5 border-2 border-black rounded-xl active:bg-gray-50 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-5 h-5"><IconSend /></div>
            <span className="text-lg font-bold">已發佈的食譜</span>
          </div>
          <div className="w-5 h-5"><IconChevronRight /></div>
        </button>

        <button onClick={() => setCurrentView('drafts_list')} className="flex items-center justify-between p-5 border-2 border-black rounded-xl active:bg-gray-50 transition-colors">
          <div className="flex items-center gap-4">
            <div className="w-5 h-5"><IconEdit /></div>
            <span className="text-lg font-bold">儲存的草稿</span>
          </div>
          <div className="w-5 h-5"><IconChevronRight /></div>
        </button>
      </div>
    </div>
  );

  const renderDraftsListView = () => (
    <div className="flex flex-col h-full bg-white relative">
      <div className="flex items-center p-4 border-b-2 border-black sticky top-0 bg-white z-10 pt-12">
        <button onClick={() => setCurrentView('profile')} className="p-4 -ml-4 w-16 h-16 flex items-center justify-center active:scale-90 transition-transform">
          <IconChevronLeft />
        </button>
        <h2 className="ml-1 font-bold text-[18px]">儲存的草稿</h2>
      </div>

      <div className="p-5 flex flex-col gap-4 overflow-y-auto hide-scrollbar">
        {draftsList.length === 0 && <p className="text-gray-500 text-center mt-10">尚無草稿</p>}
        {draftsList.map((item, idx) => (
          <div key={idx} 
              className="border-2 border-black rounded-xl p-4 flex gap-4 items-center">
            {/* 左側內容點擊進入編輯 */}
            <div className="flex flex-1 gap-4 items-center cursor-pointer active:opacity-70"
                onClick={() => {
                  resetEditor('edit_draft', item);
                  setCurrentView('draft_edit');
                }}>
              <div className="w-[70px] h-[70px] border-2 border-black border-dashed rounded-lg flex-shrink-0 flex items-center justify-center bg-transparent">
                <span className="text-xs text-gray-400 font-bold">圖片</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-[16px] truncate">{item.title}</h4>
                <p className="text-xs text-gray-500 mt-1">上次編輯於 {item.date}</p>
              </div>
            </div>
            
            {/* 右側三個點按鈕：觸發刪除視窗 */}
            <button 
              onClick={(e) => { 
                e.stopPropagation(); 
                setItemToDelete({...item, isDraft: true}); // 標記這是草稿
              }}
              className="w-10 h-10 p-2 flex items-center justify-center rotate-90 text-black active:bg-gray-100 rounded-full"
            >
              <IconMore />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCollectionsView = () => (
    <div className="flex flex-col h-full bg-white relative">
      <div className="flex items-center p-4 border-b-2 border-black sticky top-0 bg-white z-10 pt-12">
        <button onClick={() => setCurrentView('profile')} className="p-4 -ml-4 w-16 h-16 flex items-center justify-center active:scale-90 transition-transform">
          <IconChevronLeft />
        </button>
        <h2 className="ml-1 font-bold text-[18px]">我的收藏</h2>
      </div>

      <div className="p-6 grid grid-cols-2 gap-5 overflow-y-auto hide-scrollbar pb-24">
        {collections.map(folder => (
          <div key={folder.id} className="relative aspect-square border-2 border-black rounded-2xl flex flex-col active:bg-gray-50 transition-colors">
            
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowRenameCollection(folder);
                setEditCollectionName(folder.name);
              }}
              className="absolute top-2 right-10 p-2 w-8 h-8 rounded-full active:bg-gray-200 transition-colors z-10"
            >
              <IconEdit />
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                setShowDeleteCollection(folder);
              }}
              className="absolute top-2 right-2 p-2 w-8 h-8 rounded-full text-red-500 active:bg-gray-200 transition-colors z-10"
            >
              <IconClose />
            </button>
            
            <div 
              className="flex-1 p-5 flex flex-col justify-end cursor-pointer"
              onClick={() => {
                setActiveCollectionId(folder.id);
                setCurrentView('collection_detail');
              }}
            >
              <span className="font-bold text-xl mb-1">{folder.name}</span>
              <span className="text-xs font-bold text-gray-500">{folder.recipes.length} 篇食譜</span>
            </div>
          </div>
        ))}
        <div 
          onClick={() => setShowAddCollection(true)}
          className="aspect-square border-2 border-black border-dashed rounded-2xl flex items-center justify-center active:bg-gray-50 transition-colors cursor-pointer"
        >
          <span className="text-5xl font-light text-gray-400 mb-2">+</span>
        </div>
      </div>
    </div>
  );

  const renderCollectionDetailView = () => {
    const folder = collections.find(c => c.id === activeCollectionId);
    if (!folder) return null;

    return (
      <div className="flex flex-col h-full bg-white relative">
        <div className="flex items-center p-4 border-b-2 border-black sticky top-0 bg-white z-10 pt-12">
          <button onClick={() => setCurrentView('collections')} className="p-4 -ml-4 w-16 h-16 flex items-center justify-center active:scale-90 transition-transform">
            <IconChevronLeft />
          </button>
          <h2 className="ml-1 font-bold text-[18px]">{folder.name}</h2>
        </div>

        <div className="p-5 flex flex-col gap-4 overflow-y-auto hide-scrollbar">
          {folder.recipes.length === 0 && <p className="text-gray-500 text-center mt-10">資料夾目前是空的喔！</p>}
          {folder.recipes.map((item, idx) => (
            <div key={idx} onClick={() => openRecipe(item, 'collection_detail')} className="border-2 border-black rounded-xl p-4 flex gap-4 items-center cursor-pointer active:bg-gray-50 transition-colors">
              <div className="w-[70px] h-[70px] border-2 border-black border-dashed rounded-lg flex-shrink-0 flex items-center justify-center bg-transparent">
                <span className="text-xs text-gray-400 font-bold">圖片</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-[16px] truncate">{item.title}</h4>
              </div>
              <button 
                onClick={(e) => removeFromFolder(folder.id, item.id, e)} 
                className="w-10 h-10 p-2 flex items-center justify-center active:scale-90 transition-transform text-black rounded-full hover:bg-gray-100"
              >
                <IconBookmarkSolid />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderUploadedView = () => (
    <div className="flex flex-col h-full bg-white relative">
      <div className="flex items-center p-4 border-b-2 border-black sticky top-0 bg-white z-10 pt-12">
        <button onClick={() => setCurrentView('profile')} className="p-4 -ml-4 w-16 h-16 flex items-center justify-center active:scale-90 transition-transform">
          <IconChevronLeft />
        </button>
        <h2 className="ml-1 font-bold text-[18px]">已發佈的食譜</h2>
      </div>

      <div className="p-5 flex flex-col gap-4 overflow-y-auto hide-scrollbar">
        {/* 只顯示是自己 (isMine: true) 發布的食譜 */}
        {recipesList.filter(r => r.isMine).map((item, idx) => (
          <div key={item.id} className="border-2 border-black rounded-xl p-4 flex gap-4 items-center">
            <div 
              className="w-[70px] h-[70px] border-2 border-black border-dashed rounded-lg flex-shrink-0 flex items-center justify-center bg-transparent cursor-pointer active:opacity-70"
              onClick={() => {
                resetEditor('edit_uploaded', item);
                setCurrentView('uploaded_edit');
              }}
            >
              <span className="text-xs text-gray-400 font-bold">圖片</span>
            </div>
            <div 
              className="flex-1 min-w-0 cursor-pointer active:opacity-70"
              onClick={() => {
                resetEditor('edit_uploaded', item);
                setCurrentView('uploaded_edit');
              }}
            >
              <h4 className="font-bold text-[16px] truncate">{item.title}</h4>
              <p className="text-xs text-gray-500 mt-1">發布於 {item.date || '最近'}</p>
            </div>
            <button 
              onClick={(e) => { e.stopPropagation(); setItemToDelete(item); }}
              className="w-10 h-10 p-2 flex items-center justify-center rotate-90 text-black active:bg-gray-100 rounded-full"
            >
              <IconMore />
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  // --- Layout Wrapper ---
  
  const showBottomNav = ['record_start', 'explore', 'profile', 'collections', 'collection_detail', 'uploaded', 'drafts_list'].includes(currentView);
  const isRecipeNavActive = ['explore', 'profile', 'collections', 'collection_detail', 'uploaded', 'drafts_list'].includes(currentView);

  return (
    <div className="min-h-screen bg-neutral-200 flex items-center justify-center p-4 font-sans text-black">
      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      <div className="w-full max-w-[393px] h-[852px] border-[6px] border-black rounded-[3rem] overflow-hidden relative shadow-2xl bg-white flex flex-col shrink-0">
        
        {/* Dynamic Island */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[120px] h-[35px] bg-black rounded-full z-50 pointer-events-none"></div>

        {/* Global Popups & Modals */}
        {showDraftNotice && (
          <div className="absolute inset-0 bg-black/25 z-[100] animate-[fadeIn_0.2s_ease-out]">
            {}
            <div className="absolute top-20 left-4 right-4 bg-white border-2 border-black rounded-xl p-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)] flex flex-col gap-2 animate-[slideDown_0.3s_ease-out]">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-lg">您有儲存的草稿</h3>
                <button onClick={() => setShowDraftNotice(false)} className="w-8 h-8 p-1 active:scale-90">
                  <IconClose/>
                </button>
              </div>
              <p className="text-sm text-gray-600">點擊 食譜 {'>'} 個人主頁 {'>'} 儲存的草稿 以查看更多</p>
            </div>

          </div>
        )}

        {showPublishSuccess && (
          <div className="absolute inset-0 bg-black/25 z-[110] flex items-center justify-center p-6 animate-[fadeIn_0.2s_ease-out]">
            <div className="bg-white border-2 border-black rounded-xl p-6 shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col items-center gap-4 w-64 relative">
              <button onClick={() => setShowPublishSuccess(false)} className="absolute top-3 right-3 w-6 h-6 p-1 active:scale-90"><IconClose/></button>
              <h3 className="font-bold text-xl mt-2">發布成功！</h3>
            </div>
          </div>
        )}

        {showDraftSuccess && (
          <div className="absolute inset-0 bg-black/40 z-[110] flex items-center justify-center p-6 animate-[fadeIn_0.2s_ease-out]">
            <div className="bg-white border-2 border-black rounded-xl p-6 shadow-[8px_8px_0_0_rgba(0,0,0,1)] flex flex-col items-center gap-4 w-64 relative">
              <button onClick={() => setShowDraftSuccess(false)} className="absolute top-3 right-3 w-6 h-6 p-1 active:scale-90"><IconClose/></button>
              <h3 className="font-bold text-xl mt-2">草稿儲存成功！</h3>
            </div>
          </div>
        )}

        {showAddCollection && (
          <div className="absolute inset-0 bg-black/40 z-[110] flex items-center justify-center p-6 animate-[fadeIn_0.2s_ease-out]">
            <div className="bg-white border-2 border-black rounded-xl w-full max-w-sm p-6 shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
              <h3 className="font-bold text-lg mb-4">新增收藏分類</h3>
              <input 
                type="text" 
                value={newCollectionName}
                onChange={(e) => setNewCollectionName(e.target.value)}
                placeholder="輸入分類名稱" 
                className="w-full border-2 border-black rounded-lg p-3 mb-6 focus:outline-none"
              />
              <div className="flex justify-end gap-3">
                <button onClick={() => setShowAddCollection(false)} className="px-4 py-2 border-2 border-black rounded-lg font-bold">取消</button>
                <button 
                  onClick={() => {
                    if (newCollectionName) {
                      const newFolder = { 
                        id: Date.now(), 
                        name: newCollectionName, 
                        recipes: showSaveToFolder ? [showSaveToFolder] : [] 
                      };
                      setCollections([...collections, newFolder]);
                      setNewCollectionName('');
                      if (showSaveToFolder) setShowSaveToFolder(null);
                    }
                    setShowAddCollection(false);
                  }} 
                  className="px-4 py-2 border-2 border-black rounded-lg font-bold bg-black text-white"
                >
                  確認
                </button>
              </div>
            </div>
          </div>
        )}

        {showRenameCollection && (
          <div className="absolute inset-0 bg-black/40 z-[100] flex items-center justify-center p-6 animate-[fadeIn_0.2s_ease-out]">
            <div className="bg-white border-2 border-black rounded-xl w-full max-w-sm p-6 shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
              <h3 className="font-bold text-lg mb-4">重新命名資料夾</h3>
              <input 
                type="text" 
                value={editCollectionName}
                onChange={(e) => setEditCollectionName(e.target.value)}
                placeholder="輸入新名稱" 
                className="w-full border-2 border-black rounded-lg p-3 mb-6 focus:outline-none"
              />
              <div className="flex justify-end gap-3">
                <button onClick={() => setShowRenameCollection(null)} className="px-4 py-2 border-2 border-black rounded-lg font-bold">取消</button>
                <button onClick={confirmRenameFolder} className="px-4 py-2 border-2 border-black rounded-lg font-bold bg-black text-white">確認</button>
              </div>
            </div>
          </div>
        )}

        {showDeleteCollection && (
          <div className="absolute inset-0 bg-black/40 z-[100] flex items-center justify-center p-6 animate-[fadeIn_0.2s_ease-out]">
            <div className="bg-white border-2 border-black rounded-xl w-full max-w-sm p-6 shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
              <h3 className="font-bold text-xl mb-2 text-red-500">刪除資料夾</h3>
              <p className="text-gray-600 mb-6">確定要刪除「{showDeleteCollection.name}」嗎？這會移除裡面的所有收藏紀錄。</p>
              <div className="flex justify-end gap-3">
                <button onClick={() => setShowDeleteCollection(null)} className="px-4 py-2 border-2 border-black rounded-lg font-bold">取消</button>
                <button onClick={confirmDeleteFolder} className="px-4 py-2 border-2 border-red-500 bg-red-500 text-white rounded-lg font-bold">確定刪除</button>
              </div>
            </div>
          </div>
        )}

        {itemToDelete && (
          <div className="absolute inset-0 bg-black/40 z-[100] flex items-center justify-center p-6 animate-[fadeIn_0.2s_ease-out]">
            <div className="bg-white border-2 border-black rounded-xl w-full max-w-sm p-6 shadow-[8px_8px_0_0_rgba(0,0,0,1)]">
              <h3 className="font-bold text-xl mb-2">確定要刪除嗎？</h3>
              <p className="text-gray-600 mb-6">您即將刪除「{itemToDelete.title}」，此動作無法復原。</p>
              <div className="flex justify-end gap-3">
                <button onClick={() => setItemToDelete(null)} className="px-4 py-2 border-2 border-black rounded-lg font-bold">取消</button>
                <button onClick={confirmDeleteRecipe} className="px-4 py-2 border-2 border-red-500 bg-red-500 text-white rounded-lg font-bold">確定刪除</button>
              </div>
            </div>
          </div>
        )}

        {showSaveToFolder && (
          <div className="absolute inset-0 bg-black/40 z-[100] flex items-end justify-center animate-[fadeIn_0.2s_ease-out]">
            <div className="bg-white border-t-4 border-black rounded-t-[2rem] w-full p-6 pt-8 pb-12 shadow-[0_-8px_20px_rgba(0,0,0,0.1)]">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-xl">加入收藏</h3>
                <button onClick={() => setShowSaveToFolder(null)} className="w-8 h-8 p-1 active:scale-90"><IconClose/></button>
              </div>
              <div className="flex flex-col gap-3">
                {collections.map(folder => (
                  <button 
                    key={folder.id} 
                    onClick={() => saveToFolder(folder.id)}
                    className="flex items-center gap-4 p-4 border-2 border-black rounded-xl active:bg-gray-100 transition-colors"
                  >
                    <div className="w-6 h-6"><IconBookmark /></div>
                    <span className="font-bold text-lg">{folder.name}</span>
                  </button>
                ))}
                <button 
                  onClick={() => { setShowAddCollection(true); }}
                  className="flex items-center justify-center gap-2 p-4 border-2 border-black border-dashed rounded-xl active:bg-gray-100 transition-colors mt-2 text-gray-500"
                >
                  <span className="text-2xl leading-none -mt-1">+</span>
                  <span className="font-bold">新增資料夾</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Animations */}
        <style>{`
          @keyframes slideDown { from { transform: translateY(-20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        `}</style>

        {/* Main View Renderer */}
        <div className="flex-1 overflow-hidden relative">
          {currentView === 'login' && renderLoginView()}
          {currentView === 'record_start' && renderRecordStartView()}
          {currentView === 'record_active' && renderRecordActiveView()}
          {currentView === 'draft_edit' && renderDraftEditView()}
          {currentView === 'uploaded_edit' && renderUploadedEditView()}
          {currentView === 'preview_draft' && renderPreviewDraftView()}
          {currentView === 'explore' && renderExploreView()}
          {currentView === 'recipe_detail' && renderRecipeDetailView()}
          {currentView === 'profile' && renderProfileView()}
          {currentView === 'drafts_list' && renderDraftsListView()}
          {currentView === 'collections' && renderCollectionsView()}
          {currentView === 'collection_detail' && renderCollectionDetailView()}
          {currentView === 'uploaded' && renderUploadedView()}
        </div>

        {/* Global Bottom Navigation */}
        {showBottomNav && (
          <div className="h-[90px] w-full flex bg-white flex-shrink-0 z-50 border-t-2 border-black">
            <button 
              onClick={() => setCurrentView('record_start')}
              className={`flex-1 flex flex-col items-center justify-center border-r-2 border-black transition-colors ${currentView === 'record_start' ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-50'}`}
            >
              <div className="w-7 h-7 mb-1"><IconMic /></div>
              <span className="text-[11px] font-bold">錄製</span>
            </button>
            <button 
              onClick={() => setCurrentView('explore')}
              className={`flex-1 flex flex-col items-center justify-center transition-colors ${isRecipeNavActive ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-50'}`}
            >
              <div className="w-7 h-7 mb-1"><IconChefHat /></div>
              <span className="text-[11px] font-bold">食譜</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}