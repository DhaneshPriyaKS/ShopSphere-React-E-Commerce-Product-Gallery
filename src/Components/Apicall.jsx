import React, {Component} from "react";
import './Apicall.css'

export default class Apicall extends Component{
    constructor(){
        super()
        this.state ={
            data :[],
            isLoading : false

        }
    }

    componentDidMount(){
        this.setState({
            isLoading: true
        })
        fetch("https://fakestoreapi.noksha.dev/api/products")
       .then((resp) => resp.json())
       .then((respdata) => {
        this.setState({
            data:respdata.data,
            isLoading: false
        })
       })
    }
    
    render()
    {
        return(
            <>
            <div>
                {this.state.isLoading ? <div>isLoading</div>:
                (<div className="card-main">
                    {this.state.data.map((e)=>{
                        return <div key={e._id} className="card">
                        <div className="card-img"><img src={e.image}></img></div>
                        <h3 className="card-title">{e.title}</h3>
                        <p className="card-text">{e.description}</p>
                        <button className="button">Rs.{e.price}/-</button>
                        </div>
                    })}

                    </div>)}
            </div>
            </>
        )
    }

            
       
        
}
