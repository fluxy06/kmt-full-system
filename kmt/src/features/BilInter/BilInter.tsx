import React from "react";
import type { Bilbord } from "../../entities/Bilbord/bilbord";

type BilInterProps = {
    recource ?: Bilbord
}

const BilInter :React.FC<BilInterProps> = ({recource}) => {
        return(
            <div 
            style={{
                width: '100%',
            }}
            >

            </div>
        ) 
}

export default BilInter;