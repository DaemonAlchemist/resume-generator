import { useEffect, useState } from 'react'
import styles from './App.module.scss';
import { StandardTemplate } from './templates/standard';
import type { IResume, ResumeTemplate } from './templates/resume';
import { validateResume } from './templates/validate';
import { sampleResume } from './sample';

// Define the resume templates
const templateMap:{[index:string]:ResumeTemplate} = {
  standard: StandardTemplate,
}

export const App = () => {
  const [data, setData] = useState<string | null>(JSON.stringify(sampleResume, undefined, 2));
  const [template, setTemplate] = useState<string | null>("standard");
  const [error, setError] = useState<string | null>(null);
  const [resume, setResume] = useState<IResume | null>(null);
  
  useEffect(() => {
    try {
      setResume(validateResume(data || '{}'));
      setError(null);
    } catch (e:any) {
      setResume(null);
      setError(e.message);
    }
  }, []);

  const onDataChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setData(event.target.value);
    try {
      setResume(validateResume(data || '{}'));
      setError(null);
    } catch (e:any) {
      setResume(null);
      setError(e.message);
    }
  }

  const SelectedTemplate = templateMap[template as keyof typeof templateMap];

  return <div className={styles.app}>
    <div className={styles.header}>
      <h1>Resume Builder</h1>
      <textarea value={data || ""} onChange={onDataChange} />
      <select onChange={(e) => setTemplate(e.target.value)}>
        <option value="standard">Standard Template</option>
      </select>
      {!!error && <div className={styles.error}>Error: {error}</div>}
    </div>
    {!!resume && !error && <SelectedTemplate resume={resume} />} 
  </div>;
}