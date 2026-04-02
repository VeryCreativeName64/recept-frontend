import React, { useContext } from 'react';
import { ApiContext } from '../contexts/ApiContext';
import SorRecept from './SorRecept';
//ez meg a SorReceptet annyiszor fogja megjeleníteni, ahány adat van az adatbázisban
const TablazatReceptek = () => {
    const {receptLista} = useContext(ApiContext);


    return (
        <div className="table-responsive">
            <table className="table table-striped table-hover">
                <thead>
                    <tr>
                        <th>Név</th>
                        <th>Kategória</th>
                        <th>Kép</th>
                        <th>Leírás</th>
                    </tr>
                </thead>
                <tbody>
                    {receptLista.map((item) => (
                        <SorRecept
                            key={item.id}
                            recept={item}
                        />
                    ))}
                </tbody>

            </table>
        </div>
    )
}

export default TablazatReceptek;