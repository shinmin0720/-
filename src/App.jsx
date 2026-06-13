import React, { useState, useEffect } from 'react';
import { HeartPulse, User, Users, Hash, FileText, Send, Clock, Inbox, List, PenTool } from 'lucide-react';
import './App.css';

const SYMPTOM_OPTIONS = [
  { group: "복통", options: ["복통-상복부", "복통-하복부", "복통-명치", "복통-전체", "소화불량", "설사", "구토"] },
  { group: "두통", options: ["편두통", "긴장성 두통", "어지러움"] },
  { group: "외상", options: ["찰과상(까짐)", "타박상(멍)", "염좌(삠)", "열상(찢어짐)", "화상"] },
  { group: "호흡기", options: ["기침", "인후통", "콧물/코막힘", "발열"] },
  { group: "기타", options: ["눈 통증/결막염", "치통", "생리통", "직접 입력"] }
];

function App() {
  const [activeTab, setActiveTab] = useState('form');
  const [visits, setVisits] = useState([]);
  const [formData, setFormData] = useState({
    grade: '',
    classNum: '',
    studentNum: '',
    name: '',
    symptom: '',
    customSymptom: ''
  });

  useEffect(() => {
    const saved = localStorage.getItem('healthRoomVisits');
    if (saved) {
      setVisits(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('healthRoomVisits', JSON.stringify(visits));
  }, [visits]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalSymptom = formData.symptom === '직접 입력' ? formData.customSymptom : formData.symptom;

    if (!formData.grade || !formData.classNum || !formData.studentNum || !formData.name || !finalSymptom) {
      alert('모든 필드를 입력해주세요.');
      return;
    }

    const newVisit = {
      id: Date.now(),
      grade: formData.grade,
      classNum: formData.classNum,
      studentNum: formData.studentNum,
      name: formData.name,
      symptom: finalSymptom,
      timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
      date: new Date().toLocaleDateString('ko-KR')
    };

    setVisits(prev => [newVisit, ...prev]);
    setActiveTab('list'); // Switch to list tab after submit
    
    setFormData({
      grade: '',
      classNum: '',
      studentNum: '',
      name: '',
      symptom: '',
      customSymptom: ''
    });
  };

  return (
    <>
      <div className="tabs">
        <button 
          className={`tab-btn ${activeTab === 'form' ? 'active' : ''}`}
          onClick={() => setActiveTab('form')}
        >
          <PenTool size={16} style={{ marginRight: '6px' }}/> 정보 입력
        </button>
        <button 
          className={`tab-btn ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          <List size={16} style={{ marginRight: '6px' }}/> 방문 기록
        </button>
      </div>

      <div className="glass-container">
        <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', marginBottom: '20px' }}>
          <HeartPulse color="var(--primary)" size={32} />
          <h1>보건실 방문 기록</h1>
        </header>

        {activeTab === 'form' && (
          <>
            <p className="subtitle">학생의 정보를 정확하게 입력해주세요.</p>
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label><Hash size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }}/>학년</label>
                  <input 
                    type="number" 
                    name="grade"
                    placeholder="예: 1" 
                    min="1" max="6"
                    value={formData.grade}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label><Users size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }}/>반</label>
                  <input 
                    type="number" 
                    name="classNum"
                    placeholder="예: 3" 
                    min="1" max="20"
                    value={formData.classNum}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label><Hash size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }}/>번호</label>
                  <input 
                    type="number" 
                    name="studentNum"
                    placeholder="예: 15" 
                    min="1" max="50"
                    value={formData.studentNum}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label><User size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }}/>성명</label>
                <input 
                  type="text" 
                  name="name"
                  placeholder="학생 이름 입력" 
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label><FileText size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }}/>주증상</label>
                <select 
                  name="symptom" 
                  value={formData.symptom} 
                  onChange={handleInputChange}
                  required
                >
                  <option value="" disabled>증상을 선택하세요</option>
                  {SYMPTOM_OPTIONS.map(group => (
                    <optgroup key={group.group} label={group.group}>
                      {group.options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              {formData.symptom === '직접 입력' && (
                <div className="form-group" style={{ marginTop: '-10px' }}>
                  <input 
                    type="text" 
                    name="customSymptom"
                    placeholder="증상을 직접 입력해주세요." 
                    value={formData.customSymptom}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              )}

              <button type="submit" style={{ marginTop: '10px' }}>
                <Send size={18} style={{ marginRight: '8px' }}/> 기록 제출하기
              </button>
            </form>
          </>
        )}

        {activeTab === 'list' && (
          <>
            <h2>전체 방문 기록</h2>
            {visits.length === 0 ? (
              <div className="empty-state">
                <Inbox />
                <p>기록된 방문 내역이 없습니다.</p>
              </div>
            ) : (
              <div className="visit-list">
                {visits.map(visit => (
                  <div key={visit.id} className="visit-card">
                    <div className="visit-info">
                      <h3>{visit.grade}학년 {visit.classNum}반 {visit.studentNum}번 {visit.name}</h3>
                      <p><Clock size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }}/> {visit.date} {visit.timestamp}</p>
                    </div>
                    <div className="visit-symptom">
                      <div className="badge">{visit.symptom}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </>
  );
}

export default App;
